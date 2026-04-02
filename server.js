const express = require('express');
const path = require('path');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;
const databaseUrl = process.env.DATABASE_URL;
const openAiApiKey = process.env.OPENAI_API_KEY;
const openAiModel = process.env.OPENAI_MODEL || 'gpt-4.1-mini';
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const paypalClientId = process.env.PAYPAL_CLIENT_ID;
const paypalClientSecret = process.env.PAYPAL_CLIENT_SECRET;
const paypalEnv = process.env.PAYPAL_ENV === 'live' ? 'live' : 'sandbox';
const baseUrl = process.env.BASE_URL || `http://localhost:${PORT}`;
const memorySubmissions = [];

const pool = databaseUrl
  ? new Pool({
      connectionString: databaseUrl,
      ssl: {
        rejectUnauthorized: false
      }
    })
  : null;

app.use(express.json({ limit: '300kb' }));
app.use(express.static(__dirname));

function sanitize(value, fallback = '') {
  if (value === undefined || value === null) return fallback;
  return String(value).trim();
}

function mapRow(row) {
  return {
    id: row.id,
    sessionId: row.session_id,
    initialDecision: row.initial_decision,
    primaryChoice: row.primary_choice,
    outdoorChoice: row.outdoor_choice,
    email: row.email,
    note: row.note,
    journey: row.journey_json || [],
    userAgent: row.user_agent,
    createdAt: row.created_at
  };
}

function escapeCsv(value) {
  const text = value === null || value === undefined ? '' : String(value);
  if (text.includes('"') || text.includes(',') || text.includes('\n')) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function normalizeCart(cart) {
  if (!Array.isArray(cart)) return [];
  return cart
    .map((item) => ({
      name: sanitize(item?.name),
      price: Number(item?.price || 0)
    }))
    .filter((item) => item.name && Number.isFinite(item.price) && item.price > 0)
    .slice(0, 50);
}

function calculateCart(cart) {
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const shipping = subtotal >= 300 ? 0 : 35;
  const total = subtotal + shipping;
  return { subtotal, shipping, total };
}

function getAssistantInstructions() {
  return [
    'You are the AI sales assistant for Logfresh, a postharvest solutions company.',
    'Help website visitors with product selection, usage direction, storage scenarios, payment questions, and distributor cooperation.',
    'Stay concise, commercially useful, and trustworthy.',
    'If the customer asks for something outside the website context, politely redirect to product, order, shipping, or contact topics.',
    'Do not invent certifications, registrations, or unsupported legal claims.',
    'Known product directions include: 2% 1-MCP tablets, 1-MCP fresh cards, hot fogging concentrate, disinfectant programs, and residue analysis support.',
    'Relevant crops and scenarios include apples, pears, storage rooms, packhouses, and cold-chain environments.',
    'When appropriate, suggest contacting sales for pricing, regional registration, or distributor cooperation.'
  ].join(' ');
}

function extractResponseText(data) {
  if (typeof data?.output_text === 'string' && data.output_text.trim()) {
    return data.output_text.trim();
  }

  if (Array.isArray(data?.output)) {
    for (const item of data.output) {
      if (!Array.isArray(item?.content)) continue;
      for (const content of item.content) {
        if (typeof content?.text === 'string' && content.text.trim()) {
          return content.text.trim();
        }
      }
    }
  }

  return '';
}

async function generateOpenAIAnswer(question, page) {
  if (!openAiApiKey) return null;

  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${openAiApiKey}`
    },
    body: JSON.stringify({
      model: openAiModel,
      instructions: getAssistantInstructions(),
      input: `Page: ${page || 'unknown'}\nCustomer question: ${question}`,
      max_output_tokens: 220
    })
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`openai_failed:${response.status}:${text}`);
  }

  const data = await response.json();
  return extractResponseText(data);
}

async function createStripeCheckoutSession({ cart, customer }) {
  if (!stripeSecretKey) {
    return null;
  }

  const params = new URLSearchParams();
  params.set('mode', 'payment');
  params.set('success_url', `${baseUrl}/checkout.html?payment=success`);
  params.set('cancel_url', `${baseUrl}/checkout.html?payment=cancelled`);
  params.set('customer_email', sanitize(customer?.email));
  params.set('metadata[customer_name]', sanitize(customer?.name));
  params.set('metadata[company]', sanitize(customer?.company));
  params.set('metadata[notes]', sanitize(customer?.notes));

  cart.forEach((item, index) => {
    params.set(`line_items[${index}][price_data][currency]`, 'usd');
    params.set(`line_items[${index}][price_data][product_data][name]`, item.name);
    params.set(`line_items[${index}][price_data][unit_amount]`, String(Math.round(item.price * 100)));
    params.set(`line_items[${index}][quantity]`, '1');
  });

  const totals = calculateCart(cart);
  if (totals.shipping > 0) {
    const shippingIndex = cart.length;
    params.set(`line_items[${shippingIndex}][price_data][currency]`, 'usd');
    params.set(`line_items[${shippingIndex}][price_data][product_data][name]`, 'Estimated Shipping');
    params.set(`line_items[${shippingIndex}][price_data][unit_amount]`, String(Math.round(totals.shipping * 100)));
    params.set(`line_items[${shippingIndex}][quantity]`, '1');
  }

  const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${stripeSecretKey}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: params.toString()
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`stripe_failed:${response.status}:${text}`);
  }

  return response.json();
}

async function getPayPalAccessToken() {
  if (!paypalClientId || !paypalClientSecret) return null;

  const endpoint = paypalEnv === 'live'
    ? 'https://api-m.paypal.com/v1/oauth2/token'
    : 'https://api-m.sandbox.paypal.com/v1/oauth2/token';

  const auth = Buffer.from(`${paypalClientId}:${paypalClientSecret}`).toString('base64');
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`paypal_token_failed:${response.status}:${text}`);
  }

  const data = await response.json();
  return data.access_token;
}

async function createPayPalOrder({ cart, customer }) {
  const accessToken = await getPayPalAccessToken();
  if (!accessToken) return null;

  const endpoint = paypalEnv === 'live'
    ? 'https://api-m.paypal.com/v2/checkout/orders'
    : 'https://api-m.sandbox.paypal.com/v2/checkout/orders';

  const totals = calculateCart(cart);
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      intent: 'CAPTURE',
      purchase_units: [
        {
          description: 'Logfresh order',
          custom_id: sanitize(customer?.company || customer?.email || 'logfresh-order'),
          amount: {
            currency_code: 'USD',
            value: totals.total.toFixed(2)
          }
        }
      ],
      application_context: {
        brand_name: 'Logfresh',
        landing_page: 'LOGIN',
        user_action: 'PAY_NOW',
        return_url: `${baseUrl}/checkout.html?payment=success&provider=paypal`,
        cancel_url: `${baseUrl}/checkout.html?payment=cancelled&provider=paypal`
      }
    })
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`paypal_order_failed:${response.status}:${text}`);
  }

  return response.json();
}

async function ensureSchema() {
  if (!pool) return;

  await pool.query(`
    CREATE TABLE IF NOT EXISTS submissions (
      id BIGSERIAL PRIMARY KEY,
      session_id TEXT NOT NULL,
      initial_decision TEXT,
      primary_choice TEXT,
      outdoor_choice TEXT,
      email TEXT NOT NULL,
      note TEXT,
      journey_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      user_agent TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
}

app.post('/api/submissions', async (req, res) => {
  const body = req.body || {};

  const sessionId = sanitize(body.sessionId);
  const initialDecision = sanitize(body.initialDecision || 'site_submission');
  const primaryChoice = sanitize(body.primaryChoice);
  const outdoorChoice = sanitize(body.outdoorChoice);
  const email = sanitize(body.email).toLowerCase();
  const note = sanitize(body.note);
  const userAgent = sanitize(req.headers['user-agent']);
  const journey = Array.isArray(body.journey) ? body.journey.slice(0, 200) : [];

  if (!sessionId || !email) {
    return res.status(400).json({ error: 'missing_required_fields' });
  }

  if (!pool) {
    const row = {
      id: memorySubmissions.length + 1,
      session_id: sessionId,
      initial_decision: initialDecision,
      primary_choice: primaryChoice,
      outdoor_choice: outdoorChoice,
      email,
      note,
      journey_json: journey,
      user_agent: userAgent,
      created_at: new Date().toISOString()
    };
    memorySubmissions.unshift(row);
    return res.status(201).json({ ok: true, id: row.id, storage: 'memory' });
  }

  try {
    const result = await pool.query(
      `
      INSERT INTO submissions (
        session_id, initial_decision, primary_choice, outdoor_choice,
        email, note, journey_json, user_agent
      ) VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8)
      RETURNING id
      `,
      [
        sessionId,
        initialDecision,
        primaryChoice,
        outdoorChoice,
        email,
        note,
        JSON.stringify(journey),
        userAgent
      ]
    );

    return res.status(201).json({ ok: true, id: result.rows[0].id, storage: 'postgres' });
  } catch (error) {
    return res.status(500).json({ error: 'insert_failed' });
  }
});

app.get('/api/submissions', async (req, res) => {
  if (!pool) {
    return res.json(memorySubmissions.map(mapRow));
  }

  try {
    const result = await pool.query('SELECT * FROM submissions ORDER BY id DESC');
    return res.json(result.rows.map(mapRow));
  } catch (error) {
    return res.status(500).json({ error: 'query_failed' });
  }
});

app.get('/api/submissions.csv', async (req, res) => {
  const header = [
    'id',
    'created_at',
    'session_id',
    'initial_decision',
    'primary_choice',
    'outdoor_choice',
    'email',
    'note',
    'journey_json'
  ];

  if (!pool) {
    const lines = [header.join(',')];

    memorySubmissions.forEach((row) => {
      const line = [
        row.id,
        row.created_at,
        row.session_id,
        row.initial_decision,
        row.primary_choice,
        row.outdoor_choice,
        row.email,
        row.note,
        JSON.stringify(row.journey_json || [])
      ].map(escapeCsv).join(',');
      lines.push(line);
    });

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="submissions.csv"');
    return res.send(lines.join('\n'));
  }

  try {
    const result = await pool.query('SELECT * FROM submissions ORDER BY id DESC');
    const lines = [header.join(',')];

    result.rows.forEach((row) => {
      const line = [
        row.id,
        row.created_at,
        row.session_id,
        row.initial_decision,
        row.primary_choice,
        row.outdoor_choice,
        row.email,
        row.note,
        JSON.stringify(row.journey_json || [])
      ].map(escapeCsv).join(',');
      lines.push(line);
    });

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="submissions.csv"');
    return res.send(lines.join('\n'));
  } catch (error) {
    return res.status(500).send('query_failed');
  }
});

app.post('/api/ai-chat', async (req, res) => {
  const question = sanitize(req.body?.question).toLowerCase();
  const page = sanitize(req.body?.page);

  if (!question) {
    return res.status(400).json({ ok: false, error: 'missing_question' });
  }

  if (openAiApiKey) {
    try {
      const answer = await generateOpenAIAnswer(question, page);
      if (answer) {
        return res.json({ ok: true, source: 'openai', model: openAiModel, answer });
      }
    } catch (error) {
      console.error('OpenAI chat failed, falling back to local response:', error.message);
    }
  }

  let answer = 'The AI route is live. Connect this endpoint to your preferred model or agent workflow when you are ready.';

  if (question.includes('1-mcp')) {
    answer = 'For your current catalog, 2% 1-MCP tablets and 1-MCP fresh cards are two of the strongest product lines to present first.';
  } else if (question.includes('fog') || question.includes('fogging')) {
    answer = 'Your current materials support hot fogging directions for apples and pears, including fludioxonil, pyrimethanil, ethoxyquin and TBZ-related references.';
  } else if (question.includes('payment') || question.includes('paypal') || question.includes('stripe')) {
    answer = 'This site is ready to connect Stripe, PayPal, or wire-transfer approval flows through the checkout page and backend payment endpoint.';
  } else if (question.includes('contact') || question.includes('sales') || question.includes('distributor')) {
    answer = 'You can use the contact page for inquiries now, and later route those leads into CRM, email, WhatsApp, or regional sales workflows.';
  } else if (page === 'about') {
    answer = 'The company page should highlight manufacturing capability, technical support, export communication, and postharvest problem-solving experience.';
  }

  return res.json({ ok: true, source: 'fallback', answer });
});

app.post('/api/payments/stripe/checkout', async (req, res) => {
  const customer = req.body?.customer || {};
  const cart = normalizeCart(req.body?.cart);

  if (!cart.length) {
    return res.status(400).json({ ok: false, error: 'empty_cart' });
  }

  if (!stripeSecretKey) {
    return res.status(503).json({ ok: false, error: 'stripe_not_configured' });
  }

  try {
    const session = await createStripeCheckoutSession({ cart, customer });
    return res.json({ ok: true, provider: 'stripe', url: session.url, id: session.id });
  } catch (error) {
    console.error('Stripe checkout failed:', error.message);
    return res.status(500).json({ ok: false, error: 'stripe_checkout_failed' });
  }
});

app.post('/api/payments/paypal/order', async (req, res) => {
  const customer = req.body?.customer || {};
  const cart = normalizeCart(req.body?.cart);

  if (!cart.length) {
    return res.status(400).json({ ok: false, error: 'empty_cart' });
  }

  if (!paypalClientId || !paypalClientSecret) {
    return res.status(503).json({ ok: false, error: 'paypal_not_configured' });
  }

  try {
    const order = await createPayPalOrder({ cart, customer });
    const approveLink = Array.isArray(order.links)
      ? order.links.find((link) => link.rel === 'approve')
      : null;

    return res.json({
      ok: true,
      provider: 'paypal',
      id: order.id,
      url: approveLink?.href || null
    });
  } catch (error) {
    console.error('PayPal order failed:', error.message);
    return res.status(500).json({ ok: false, error: 'paypal_order_failed' });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

async function start() {
  try {
    await ensureSchema();
    app.listen(PORT, () => {
      const storage = pool ? 'postgres' : 'memory';
      console.log(`dateornot server running on http://localhost:${PORT} using ${storage} storage`);
    });
  } catch (error) {
    console.error('Failed to initialize database schema:', error.message);
    process.exit(1);
  }
}

start();
