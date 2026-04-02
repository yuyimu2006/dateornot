const STORAGE_KEY = 'logfresh_cart_v1';
const SITE_CONFIG = window.SITE_CONFIG || {
  aiEndpoint: '/api/ai-chat',
  stripeCheckoutEndpoint: '/api/payments/stripe/checkout',
  paypalCheckoutEndpoint: '/api/payments/paypal/order',
  submissionEndpoint: '/api/submissions'
};

const translations = {
  en: {
    utilityText: 'Global supply for importers, packers, distributors and cold stores.',
    brandTagline: 'Postharvest technologies for global fresh produce markets.',
    navHome: 'Home',
    navProducts: 'Products',
    navAbout: 'About',
    navContact: 'Contact',
    navCheckout: 'Checkout',
    cartLabel: 'Cart',
    headerCta: 'Request Quote',
    heroImageTitle: 'Homepage Banner Placeholder',
    heroImageText: 'Replace with apples, pears, warehouse or treatment scene.',
    homeHeroLabel: 'Global Postharvest Solutions',
    homeHeroTitle: 'Keep fruit fresher, protect quality in storage, and support buyers worldwide.',
    homeHeroText: 'Logfresh is positioned as a multilingual postharvest website for 1-MCP solutions, hot fogging products, disinfectants, residue-analysis support and global distributor communication.',
    shopNow: 'Explore Products',
    learnCompany: 'Our Company',
    homeBlock1Title: 'Apples & Pears',
    homeBlock1Text: 'Storage quality, scald control, disease management and 1-MCP programs.',
    homeBlock2Title: 'Cold Storage',
    homeBlock2Text: 'Disinfection, fogging workflows and technical operation support.',
    homeBlock3Title: 'Global Trade',
    homeBlock3Text: 'English, Chinese and Spanish entry for exporters, distributors and packers.',
    featuredEyebrow: 'Featured Lines',
    featuredTitle: 'Core product lines already supported by your materials.',
    featured1Text: 'For containers, small rooms, medium cold stores and large overseas treatment spaces.',
    featured2Text: 'Suitable for apples, dragon fruit, avocado, mango, kiwi, broccoli, tomato and more.',
    featured3Title: 'Hot Fogging Concentrate',
    featured3Text: 'Fludioxonil, pyrimethanil, ethoxyquin and TBZ directions for apple and pear programs.',
    viewCatalog: 'View Catalog',
    whyEyebrow: 'Why This Site',
    whyTitle: 'A homepage for presentation, and separate pages for real browsing and action.',
    whyText: 'Instead of squeezing everything into one page, the site now leads users into a catalog page, company page, contact page and checkout page. That makes it much easier to connect AI tools, payment systems and your backend later.',
    whyItem1: 'Homepage for trust, positioning and key product exposure',
    whyItem2: 'Dedicated product page for shopping and technical browsing',
    whyItem3: 'Dedicated checkout and contact flows for conversion',
    footerText: 'Postharvest technologies, multilingual communication, and global order readiness.',
    aiHeader: 'AI Sales Assistant',
    aiGreeting: 'Hello, I can help with product fit, order questions and payment guidance.',
    aiInputPlaceholder: 'Ask about products, payment or shipping...',
    aiSend: 'Send',
    productsPageLabel: 'Product Catalog',
    productsPageTitle: 'Browse product lines with technical context and direct order actions.',
    product1Text: 'Materials mention 0.2L, 1L and 4L catalyst-liquid combinations, suitable for containers, small rooms and medium / large cold-storage applications.',
    product2Text: 'The fresh-card document provides clear usage guidance for ethylene-sensitive fruits and vegetables, including apples, dragon fruit, avocado, mango, pear, kiwi, broccoli, pepper and tomato.',
    product3Text: 'Your hot-fogging instruction includes 10% fludioxonil, 16% pyrimethanil, 18% ethoxyquin and 99% TBZ references for postharvest disease and scald management.',
    product4Text: 'Training material covers storage-room sanitation, fogging equipment use, cold-storage disinfection workflows and LogFresh disinfectant positioning.',
    product5Text: 'The fludioxonil analysis document provides bilingual HPLC-based method content for residue analysis in fruits and aqueous solution testing.',
    aboutPageLabel: 'About Logfresh',
    aboutPageTitle: 'A company page ready for brand story, manufacturing trust and global buyer communication.',
    aboutEyebrow: 'Company Profile',
    aboutTitle: 'A company introduction block that feels like a traditional corporate site.',
    aboutText: 'This section should describe the company, manufacturing capability, technical service, export experience, product registration direction, and commitment to helping customers reduce postharvest loss.',
    aboutItem1: 'Postharvest product development and technical support',
    aboutItem2: 'Global-oriented communication in English, Chinese and Spanish',
    aboutItem3: 'Support for distributors, packhouses, cold stores and technical buyers',
    capabilityEyebrow: 'Capabilities',
    capabilityTitle: 'What buyers should quickly understand about the company.',
    capability1Title: 'Product Depth',
    capability1Text: '1-MCP, hot fogging, disinfectant and residue-support product directions.',
    capability2Title: 'Technical Support',
    capability2Text: 'Training materials, method references and application guidance for buyers.',
    capability3Title: 'Global Communication',
    capability3Text: 'Multilingual structure for export-facing sales, distributors and technical partners.',
    contactPageLabel: 'Contact Us',
    contactPageTitle: 'A direct page for sales contact, technical support, and distributor inquiries.',
    contactEyebrow: 'Sales Channels',
    contactTitle: 'Request a quote, distributor discussion or technical follow-up.',
    contactText: 'This area can later connect to CRM, WhatsApp, email routing and territory-specific sales managers.',
    sendMessage: 'Send Message',
    checkoutPageLabel: 'Checkout',
    checkoutPageTitle: 'A real checkout page structure, ready for backend and payment integration.',
    cartTitle: 'Selected Products',
    emptyCart: 'No products selected yet.',
    paymentTitle: 'Payment and quote options',
    paymentNote: 'Fill in customer details first. Stripe will open a hosted checkout page. PayPal will open an approval page.',
    wireTransfer: 'Wire Transfer',
    invoiceOption: 'Proforma Invoice',
    subtotal: 'Subtotal',
    shipping: 'Estimated Shipping',
    estimatedTotal: 'Estimated Total',
    payNow: 'Pay with Stripe',
    payWithPayPal: 'Pay with PayPal',
    requestQuote: 'Request Formal Quote',
    fieldName: 'Name',
    fieldCompany: 'Company',
    fieldEmail: 'Email',
    fieldRegion: 'Region',
    fieldMessage: 'Message',
    fieldOrderNotes: 'Order Notes',
    placeholderRegion: 'North America / Europe / LATAM...',
    qq1Label: '1-MCP',
    qq1Question: 'Which 1-MCP product fits packaging spaces?',
    qq2Label: 'Fogging',
    qq2Question: 'Do you support hot fogging for apples and pears?',
    qq3Label: 'Payment',
    qq3Question: 'How will online payment connect later?',
    qqSalesLabel: 'Sales',
    qqSalesQuestion: 'How can I reach sales?',
    qqDistLabel: 'Distributor',
    qqDistQuestion: 'Can I ask for distributor cooperation?',
    qqCompanyLabel: 'Company',
    qqCompanyQuestion: 'What should the company page highlight for distributors?',
    qqContactLabel: 'Contact',
    qqContactQuestion: 'How can buyers contact sales?',
    qqQuoteLabel: 'Quote',
    qqQuoteQuestion: 'Can I request a formal quote instead of instant payment?',
    contactSuccess: 'Message sent. You can now route this into CRM, email or AI workflows.',
    contactError: 'Submission failed. Check your backend or API route.',
    paymentConfigured: 'Payment session created. Redirecting now...',
    checkoutSuccess: 'Order request saved. Connect your Stripe / PayPal session next.',
    checkoutError: 'Checkout submission failed. Check your backend route.',
    paypalRedirecting: 'PayPal order created. Redirecting now...',
    paymentUnavailable: 'Payment is not configured yet. Add your Stripe or PayPal environment variables first.',
    quoteFlowReady: 'Formal quote flow can now be connected to your CRM or manual sales approval pipeline.',
    aiNoAnswer: 'AI endpoint connected but no answer returned.',
    aiFallback: 'This AI panel is ready for your backend AI endpoint. Right now it is running in fallback demo mode.',
    aiReply1mcp: 'Based on your current materials, 2% 1-MCP tablets and 1-MCP fresh cards are two of the strongest product lines to present first.',
    aiReplyFogging: 'Your materials already support hot fogging directions for apples and pears, including fludioxonil, pyrimethanil, ethoxyquin and TBZ references.',
    aiReplyPayment: 'The checkout page is ready for Stripe, PayPal or wire-transfer integration by connecting your payment endpoint in script configuration or backend routes.',
    aiReplyContact: 'The contact page can already collect inquiries through /api/submissions, and you can later route them into CRM, email or WhatsApp workflows.'
  },
  zh: {
    utilityText: '面向进口商、包装厂、经销商和冷库客户的全球供应平台。',
    brandTagline: '服务全球生鲜市场的采后保鲜技术。',
    navHome: '首页',
    navProducts: '产品',
    navAbout: '公司介绍',
    navContact: '联系我们',
    navCheckout: '结算',
    cartLabel: '购物车',
    headerCta: '申请报价',
    heroImageTitle: '首页横幅图片预留位',
    heroImageText: '可替换为苹果、梨、仓储、处理现场等图片。',
    homeHeroLabel: '全球采后解决方案',
    homeHeroTitle: '延长果蔬新鲜度，守住仓储品质，服务全球客户。',
    homeHeroText: 'Logfresh 现在被组织成一个面向国际市场的多语言采后网站，覆盖 1-MCP、热雾剂、消毒剂、农残分析支持以及全球经销合作沟通。',
    shopNow: '查看产品',
    learnCompany: '了解公司',
    homeBlock1Title: '苹果与梨',
    homeBlock1Text: '围绕保鲜、虎皮控制、病害管理和 1-MCP 方案展开。',
    homeBlock2Title: '冷库场景',
    homeBlock2Text: '覆盖消毒、热雾处理流程和技术操作支持。',
    homeBlock3Title: '全球贸易',
    homeBlock3Text: '支持英文、中文、西班牙语，方便出口、经销与包装厂客户使用。',
    featuredEyebrow: '核心产品线',
    featuredTitle: '已经可以直接上线展示的重点产品内容。',
    featured1Text: '适用于集装箱、小型空间、中型冷库和海外大库处理场景。',
    featured2Text: '适用于苹果、火龙果、牛油果、芒果、猕猴桃、西兰花、西红柿等。',
    featured3Title: '热雾剂产品线',
    featured3Text: '覆盖咯菌腈、嘧霉胺、乙氧基喹啉和 TBZ 等苹果、梨方案方向。',
    viewCatalog: '查看目录',
    whyEyebrow: '网站结构',
    whyTitle: '首页负责展示，其他页面负责真实浏览和转化。',
    whyText: '现在不再把所有内容堆在一个页面里，而是拆成产品页、公司页、联系页和结算页，更方便你后续接 AI、支付和后端接口。',
    whyItem1: '首页负责建立信任、品牌定位和重点产品曝光',
    whyItem2: '产品页负责浏览、选品和技术信息承接',
    whyItem3: '联系页和结算页负责询盘、订单和支付转化',
    footerText: '采后保鲜技术、多语言沟通和全球订单承接能力。',
    aiHeader: 'AI 销售助手',
    aiGreeting: '你好，我可以帮助你选择产品、解答订单问题并说明支付方式。',
    aiInputPlaceholder: '可以咨询产品、支付、物流或合作问题...',
    aiSend: '发送',
    productsPageLabel: '产品目录',
    productsPageTitle: '带技术背景和直接下单动作的产品浏览页。',
    product1Text: '现有资料提到 0.2L、1L 和 4L 催化液组合，适用于集装箱、小型空间和中大型冷库。',
    product2Text: '保鲜卡说明已经给出对乙烯敏感型果蔬的明确使用指导，包括苹果、火龙果、牛油果、芒果、梨、猕猴桃、西兰花、辣椒和西红柿。',
    product3Text: '热雾剂资料中已经覆盖 10% 咯菌腈、16% 嘧霉胺、18% 乙氧基喹啉和 99% TBZ 等方向。',
    product4Text: '培训资料已经覆盖库房消毒、雾化设备使用、冷库消毒流程以及 LogFresh 消毒剂定位。',
    product5Text: '咯菌腈分析资料可支撑双语 HPLC 方法说明页面，适合技术型客户。',
    aboutPageLabel: '关于 Logfresh',
    aboutPageTitle: '一个可直接承接品牌故事、制造信任和国际客户沟通的公司页面。',
    aboutEyebrow: '公司介绍',
    aboutTitle: '更像传统企业官网的公司介绍内容区。',
    aboutText: '这里建议重点展示公司背景、制造能力、技术服务、出口经验、登记方向，以及帮助客户降低采后损耗的能力。',
    aboutItem1: '采后产品研发与技术支持能力',
    aboutItem2: '支持中文、英文和西班牙语的全球化沟通',
    aboutItem3: '服务经销商、包装厂、冷库和技术型采购客户',
    capabilityEyebrow: '能力展示',
    capabilityTitle: '让客户快速理解公司的几个关键能力。',
    capability1Title: '产品深度',
    capability1Text: '覆盖 1-MCP、热雾剂、消毒剂和农残支持方向。',
    capability2Title: '技术支持',
    capability2Text: '具备培训材料、分析方法和应用指导内容。',
    capability3Title: '全球沟通',
    capability3Text: '适合出口销售、经销合作和技术伙伴沟通。',
    contactPageLabel: '联系我们',
    contactPageTitle: '专门用于销售联系、技术支持和经销咨询的页面。',
    contactEyebrow: '销售渠道',
    contactTitle: '申请报价、经销合作或技术跟进。',
    contactText: '这里后续可以接 CRM、WhatsApp、邮箱分发和区域销售经理。',
    sendMessage: '发送消息',
    checkoutPageLabel: '结算',
    checkoutPageTitle: '一个已经为后端和支付接入预留好的结算页面结构。',
    cartTitle: '已选产品',
    emptyCart: '当前还没有选择任何产品。',
    paymentTitle: '支付与报价方式',
    paymentNote: '请先填写客户信息。Stripe 会打开托管支付页，PayPal 会打开授权支付页。',
    wireTransfer: '银行电汇',
    invoiceOption: '形式发票',
    subtotal: '小计',
    shipping: '预估运费',
    estimatedTotal: '预估总额',
    payNow: '使用 Stripe 支付',
    payWithPayPal: '使用 PayPal 支付',
    requestQuote: '申请正式报价',
    fieldName: '姓名',
    fieldCompany: '公司',
    fieldEmail: '邮箱',
    fieldRegion: '区域',
    fieldMessage: '留言内容',
    fieldOrderNotes: '订单备注',
    placeholderRegion: '北美 / 欧洲 / 拉美等',
    qq1Label: '1-MCP',
    qq1Question: '哪一种 1-MCP 产品更适合包装空间使用？',
    qq2Label: '热雾剂',
    qq2Question: '你们是否支持苹果和梨的热雾剂方案？',
    qq3Label: '支付',
    qq3Question: '后续在线支付会怎么接入？',
    qqSalesLabel: '销售',
    qqSalesQuestion: '我应该怎样联系销售？',
    qqDistLabel: '经销',
    qqDistQuestion: '我可以咨询经销合作吗？',
    qqCompanyLabel: '公司',
    qqCompanyQuestion: '公司页面最应该向经销商突出哪些内容？',
    qqContactLabel: '联系',
    qqContactQuestion: '买家应该通过什么方式联系销售？',
    qqQuoteLabel: '报价',
    qqQuoteQuestion: '我可以先申请正式报价，而不是立即支付吗？',
    contactSuccess: '消息已提交。后续可以直接流转到 CRM、邮箱或 AI 工作流。',
    contactError: '提交失败，请检查后端或 API 路由。',
    paymentConfigured: '支付会话已创建，正在跳转...',
    checkoutSuccess: '订单请求已保存。下一步可以直接接入 Stripe / PayPal 支付流程。',
    checkoutError: '结算提交失败，请检查后端接口。',
    paypalRedirecting: 'PayPal 订单已创建，正在跳转...',
    paymentUnavailable: '支付尚未配置，请先补充 Stripe 或 PayPal 环境变量。',
    quoteFlowReady: '正式报价流程可以在这里接入 CRM 或人工销售审批链路。',
    aiNoAnswer: 'AI 接口已连接，但没有返回有效回复。',
    aiFallback: '这个 AI 面板已经为你的后端 AI 接口预留好了，目前运行的是本地演示回复。',
    aiReply1mcp: '根据你现在的资料，2% 1-MCP 片剂和 1-MCP 保鲜卡是最适合优先展示的两条产品线。',
    aiReplyFogging: '你现在的资料已经支持苹果和梨的热雾剂方向，包括咯菌腈、嘧霉胺、乙氧基喹啉和 TBZ 等内容。',
    aiReplyPayment: '结算页已经为 Stripe、PayPal 或电汇审核预留好了入口，只需要接上你的支付接口即可。',
    aiReplyContact: '联系页已经可以通过 /api/submissions 收集询盘，后续可以转到 CRM、邮箱或 WhatsApp 流程。'
  },
  es: {
    utilityText: 'Plataforma global para importadores, empacadoras, distribuidores y camaras frias.',
    brandTagline: 'Tecnologias poscosecha para el mercado global de productos frescos.',
    navHome: 'Inicio',
    navProducts: 'Productos',
    navAbout: 'Empresa',
    navContact: 'Contacto',
    navCheckout: 'Pago',
    cartLabel: 'Carrito',
    headerCta: 'Solicitar cotizacion',
    heroImageTitle: 'Espacio reservado para banner principal',
    heroImageText: 'Reemplazar por imagen de manzanas, peras, almacen o tratamiento.',
    homeHeroLabel: 'Soluciones poscosecha globales',
    homeHeroTitle: 'Mantener la frescura, proteger la calidad en almacenamiento y servir a compradores de todo el mundo.',
    homeHeroText: 'Logfresh ahora esta organizado como un sitio poscosecha multilingue para 1-MCP, niebla termica, desinfectantes, soporte de analisis de residuos y comunicacion con distribuidores globales.',
    shopNow: 'Ver productos',
    learnCompany: 'Nuestra empresa',
    homeBlock1Title: 'Manzanas y peras',
    homeBlock1Text: 'Calidad en almacenamiento, control de escaldado, manejo de enfermedades y programas 1-MCP.',
    homeBlock2Title: 'Camara fria',
    homeBlock2Text: 'Desinfeccion, flujos de niebla y soporte tecnico de operacion.',
    homeBlock3Title: 'Comercio global',
    homeBlock3Text: 'Entrada en ingles, chino y espanol para exportadores, distribuidores y empacadoras.',
    featuredEyebrow: 'Lineas destacadas',
    featuredTitle: 'Lineas centrales de producto ya respaldadas por tus materiales.',
    featured1Text: 'Para contenedores, espacios pequenos, camaras medianas y grandes tratamientos en el extranjero.',
    featured2Text: 'Adecuado para manzanas, dragon fruit, aguacate, mango, kiwi, brocoli, tomate y mas.',
    featured3Title: 'Concentrado de niebla termica',
    featured3Text: 'Incluye direcciones de fludioxonil, pyrimethanil, ethoxyquin y TBZ para programas de manzana y pera.',
    viewCatalog: 'Ver catalogo',
    whyEyebrow: 'Estructura del sitio',
    whyTitle: 'La portada presenta la marca y las otras paginas sirven para navegar y convertir.',
    whyText: 'En lugar de meter todo en una sola pagina, el sitio ahora lleva al usuario a paginas separadas de catalogo, empresa, contacto y checkout. Eso facilita conectar AI, pagos y backend mas adelante.',
    whyItem1: 'Portada para confianza, posicionamiento y exposicion de productos clave',
    whyItem2: 'Pagina de productos para compra y navegacion tecnica',
    whyItem3: 'Paginas de contacto y checkout para conversion',
    footerText: 'Tecnologia poscosecha, comunicacion multilingue y preparacion para pedidos globales.',
    aiHeader: 'Asistente AI de ventas',
    aiGreeting: 'Hola, puedo ayudarte a elegir productos, responder dudas del pedido y explicar el pago.',
    aiInputPlaceholder: 'Pregunta sobre productos, pagos, envios o cooperacion...',
    aiSend: 'Enviar',
    productsPageLabel: 'Catalogo de productos',
    productsPageTitle: 'Explora lineas de producto con contexto tecnico y accion directa de pedido.',
    product1Text: 'Los materiales mencionan combinaciones de 0.2L, 1L y 4L adecuadas para contenedores, espacios pequenos y camaras frias medianas o grandes.',
    product2Text: 'El documento de tarjeta de frescura ya da una guia clara para frutas y hortalizas sensibles al etileno, incluidas manzanas, dragon fruit, aguacate, mango, pera, kiwi, brocoli, pimiento y tomate.',
    product3Text: 'La documentacion de niebla termica ya cubre 10% fludioxonil, 16% pyrimethanil, 18% ethoxyquin y 99% TBZ.',
    product4Text: 'El material de formacion ya cubre desinfeccion de almacenes, uso de equipos de nebulizacion y flujo de desinfeccion de camaras frias.',
    product5Text: 'El material de analisis de fludioxonil puede respaldar una pagina tecnica bilingue basada en HPLC para clientes tecnicos.',
    aboutPageLabel: 'Sobre Logfresh',
    aboutPageTitle: 'Una pagina empresarial lista para contar la historia de marca y generar confianza internacional.',
    aboutEyebrow: 'Perfil de la empresa',
    aboutTitle: 'Un bloque corporativo con la sensacion de un sitio empresarial tradicional.',
    aboutText: 'Aqui conviene mostrar la historia de la empresa, capacidad de manufactura, servicio tecnico, experiencia exportadora, orientacion regulatoria y compromiso con reducir perdidas poscosecha.',
    aboutItem1: 'Desarrollo de productos poscosecha y soporte tecnico',
    aboutItem2: 'Comunicacion global en chino, ingles y espanol',
    aboutItem3: 'Soporte para distribuidores, empacadoras, camaras frias y compradores tecnicos',
    capabilityEyebrow: 'Capacidades',
    capabilityTitle: 'Lo que el comprador debe entender rapidamente sobre la empresa.',
    capability1Title: 'Profundidad de producto',
    capability1Text: 'Incluye 1-MCP, niebla termica, desinfectantes y soporte de residuos.',
    capability2Title: 'Soporte tecnico',
    capability2Text: 'Materiales de formacion, metodos de analisis y guias de aplicacion para clientes.',
    capability3Title: 'Comunicacion global',
    capability3Text: 'Estructura multilingue para ventas de exportacion, distribuidores y socios tecnicos.',
    contactPageLabel: 'Contactanos',
    contactPageTitle: 'Una pagina directa para ventas, soporte tecnico y consultas de distribucion.',
    contactEyebrow: 'Canales comerciales',
    contactTitle: 'Solicita cotizacion, cooperacion de distribucion o seguimiento tecnico.',
    contactText: 'Esta area luego puede conectarse con CRM, WhatsApp, correo y gerentes regionales.',
    sendMessage: 'Enviar mensaje',
    checkoutPageLabel: 'Checkout',
    checkoutPageTitle: 'Una estructura real de checkout, lista para integrarse con backend y pagos.',
    cartTitle: 'Productos seleccionados',
    emptyCart: 'Todavia no has seleccionado productos.',
    paymentTitle: 'Opciones de pago y cotizacion',
    paymentNote: 'Primero completa los datos del cliente. Stripe abrira una pagina de pago alojada y PayPal abrira su pagina de aprobacion.',
    wireTransfer: 'Transferencia bancaria',
    invoiceOption: 'Factura proforma',
    subtotal: 'Subtotal',
    shipping: 'Envio estimado',
    estimatedTotal: 'Total estimado',
    payNow: 'Pagar con Stripe',
    payWithPayPal: 'Pagar con PayPal',
    requestQuote: 'Solicitar cotizacion formal',
    fieldName: 'Nombre',
    fieldCompany: 'Empresa',
    fieldEmail: 'Correo',
    fieldRegion: 'Region',
    fieldMessage: 'Mensaje',
    fieldOrderNotes: 'Notas del pedido',
    placeholderRegion: 'Norteamerica / Europa / LATAM...',
    qq1Label: '1-MCP',
    qq1Question: '¿Que producto 1-MCP encaja mejor para espacios de empaque?',
    qq2Label: 'Niebla',
    qq2Question: '¿Ofrecen soluciones de niebla termica para manzanas y peras?',
    qq3Label: 'Pago',
    qq3Question: '¿Como se conectara despues el pago en linea?',
    qqSalesLabel: 'Ventas',
    qqSalesQuestion: '¿Como puedo contactar al equipo de ventas?',
    qqDistLabel: 'Distribuidor',
    qqDistQuestion: '¿Puedo consultar sobre cooperacion de distribucion?',
    qqCompanyLabel: 'Empresa',
    qqCompanyQuestion: '¿Que deberia destacar la pagina de empresa para distribuidores?',
    qqContactLabel: 'Contacto',
    qqContactQuestion: '¿Como pueden los compradores contactar ventas?',
    qqQuoteLabel: 'Cotizacion',
    qqQuoteQuestion: '¿Puedo solicitar una cotizacion formal en lugar de pagar ahora?',
    contactSuccess: 'Mensaje enviado. Ahora puedes llevarlo a CRM, correo o flujos de AI.',
    contactError: 'Error al enviar. Revisa tu backend o la ruta API.',
    paymentConfigured: 'Sesion de pago creada. Redirigiendo ahora...',
    checkoutSuccess: 'Solicitud de pedido guardada. El siguiente paso es conectar Stripe o PayPal.',
    checkoutError: 'Fallo al enviar checkout. Revisa la ruta del backend.',
    paypalRedirecting: 'Pedido PayPal creado. Redirigiendo ahora...',
    paymentUnavailable: 'El pago todavia no esta configurado. Agrega primero tus variables de Stripe o PayPal.',
    quoteFlowReady: 'El flujo de cotizacion formal ya puede conectarse a tu CRM o al proceso manual de ventas.',
    aiNoAnswer: 'El endpoint AI esta conectado, pero no devolvio respuesta util.',
    aiFallback: 'Este panel AI ya esta listo para tu endpoint AI de backend. Por ahora funciona en modo demo.',
    aiReply1mcp: 'Segun tus materiales actuales, las tabletas 2% 1-MCP y las tarjetas 1-MCP son dos de las lineas mas fuertes para mostrar primero.',
    aiReplyFogging: 'Tus materiales ya respaldan direcciones de niebla termica para manzanas y peras, incluyendo fludioxonil, pyrimethanil, ethoxyquin y TBZ.',
    aiReplyPayment: 'La pagina de checkout ya esta preparada para Stripe, PayPal o validacion de transferencia conectando tu endpoint de pago.',
    aiReplyContact: 'La pagina de contacto ya puede recoger consultas por /api/submissions y luego llevarlas a CRM, correo o WhatsApp.'
  }
};

const state = {
  language: localStorage.getItem('logfresh_lang') || 'en',
  cart: []
};

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
}

function setLanguage(language) {
  state.language = translations[language] ? language : 'en';
  localStorage.setItem('logfresh_lang', state.language);
  document.documentElement.lang = state.language === 'zh' ? 'zh-CN' : state.language;

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    const value = translations[state.language]?.[key];
    if (value) node.textContent = value;
  });

  document.querySelectorAll('.language-pill').forEach((button) => {
    button.classList.toggle('active', button.dataset.language === state.language);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    const value = translations[state.language]?.[key];
    if (value) node.placeholder = value;
  });

  applyLocalizedFields();
}

function setTextIfFound(selector, text) {
  const node = document.querySelector(selector);
  if (node && text) node.textContent = text;
}

function setPlaceholderIfFound(selector, text) {
  const node = document.querySelector(selector);
  if (node && text) node.placeholder = text;
}

function applyLocalizedFields() {
  const t = translations[state.language];
  setTextIfFound('label[for="contactName"]', t.fieldName);
  setTextIfFound('label[for="contactCompany"]', t.fieldCompany);
  setTextIfFound('label[for="contactEmail"]', t.fieldEmail);
  setTextIfFound('label[for="contactRegion"]', t.fieldRegion);
  setTextIfFound('label[for="contactMessage"]', t.fieldMessage);
  setTextIfFound('label[for="checkoutName"]', t.fieldName);
  setTextIfFound('label[for="checkoutCompany"]', t.fieldCompany);
  setTextIfFound('label[for="checkoutEmail"]', t.fieldEmail);
  setTextIfFound('label[for="checkoutNotes"]', t.fieldOrderNotes);
  setPlaceholderIfFound('#contactRegion', t.placeholderRegion);

  const quickButtons = document.querySelectorAll('.quick-question');
  quickButtons.forEach((button, index) => {
    const page = document.body.dataset.page;
    if (page === 'home' || page === 'products') {
      const keys = [
        ['qq1Label', 'qq1Question'],
        ['qq2Label', 'qq2Question'],
        ['qq3Label', 'qq3Question']
      ];
      const pair = keys[index];
      if (pair) {
        button.textContent = t[pair[0]];
        button.dataset.question = t[pair[1]];
      }
    }
    if (page === 'about') {
      const keys = [
        ['qqCompanyLabel', 'qqCompanyQuestion'],
        ['qqContactLabel', 'qqContactQuestion']
      ];
      const pair = keys[index];
      if (pair) {
        button.textContent = t[pair[0]];
        button.dataset.question = t[pair[1]];
      }
    }
    if (page === 'contact') {
      const keys = [
        ['qqSalesLabel', 'qqSalesQuestion'],
        ['qqDistLabel', 'qqDistQuestion']
      ];
      const pair = keys[index];
      if (pair) {
        button.textContent = t[pair[0]];
        button.dataset.question = t[pair[1]];
      }
    }
    if (page === 'checkout') {
      const keys = [
        ['qq3Label', 'qq3Question'],
        ['qqQuoteLabel', 'qqQuoteQuestion']
      ];
      const pair = keys[index];
      if (pair) {
        button.textContent = t[pair[0]];
        button.dataset.question = t[pair[1]];
      }
    }
  });
}

function highlightNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.classList.toggle('active-nav', link.dataset.nav === page);
  });
}

function updateHeaderCartCount() {
  const count = state.cart.length;
  const target = document.getElementById('headerCartCount');
  if (target) target.textContent = String(count);
}

function renderCheckout() {
  const cartItems = document.getElementById('cartItems');
  const cartCount = document.getElementById('cartCount');
  const subtotalValue = document.getElementById('subtotalValue');
  const shippingValue = document.getElementById('shippingValue');
  const totalValue = document.getElementById('totalValue');

  if (!cartItems || !cartCount || !subtotalValue || !shippingValue || !totalValue) return;

  if (!state.cart.length) {
    cartItems.innerHTML = `<p class="empty-cart">${translations[state.language].emptyCart}</p>`;
    cartCount.textContent = '0';
    subtotalValue.textContent = '$0';
    shippingValue.textContent = '$0';
    totalValue.textContent = '$0';
    return;
  }

  const subtotal = state.cart.reduce((sum, item) => sum + item.price, 0);
  const shipping = subtotal >= 300 ? 0 : 35;
  const total = subtotal + shipping;

  cartItems.innerHTML = state.cart.map((item) => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <span>$${item.price}</span>
      </div>
      <span>x1</span>
    </div>
  `).join('');

  cartCount.textContent = String(state.cart.length);
  subtotalValue.textContent = `$${subtotal}`;
  shippingValue.textContent = `$${shipping}`;
  totalValue.textContent = `$${total}`;
}

function appendChat(text, role) {
  const chat = document.getElementById('aiChat');
  if (!chat) return;
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${role}`;
  bubble.textContent = text;
  chat.appendChild(bubble);
}

async function handleAiPrompt(question) {
  appendChat(question, 'user');

  if (SITE_CONFIG.aiEndpoint) {
    try {
      const response = await fetch(SITE_CONFIG.aiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, page: document.body.dataset.page })
      });
      const data = await response.json();
      appendChat(data.answer || translations[state.language].aiNoAnswer, 'ai');
      return;
    } catch {}
  }

  let reply = translations[state.language].aiFallback;
  if (question.toLowerCase().includes('1-mcp')) {
    reply = translations[state.language].aiReply1mcp;
  } else if (question.toLowerCase().includes('fogging')) {
    reply = translations[state.language].aiReplyFogging;
  } else if (question.toLowerCase().includes('payment')) {
    reply = translations[state.language].aiReplyPayment;
  } else if (question.toLowerCase().includes('sales') || question.toLowerCase().includes('contact')) {
    reply = translations[state.language].aiReplyContact;
  }
  appendChat(reply, 'ai');
}

function showStatus(target, message, isError = false) {
  if (!target) return;
  target.textContent = message;
  target.classList.remove('hidden');
  target.style.background = isError ? '#f7e6dc' : '';
  target.style.color = isError ? '#8c4f28' : '';
}

async function submitToBackend(payload) {
  const response = await fetch(SITE_CONFIG.submissionEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error('submit_failed');
  }

  return response.json();
}

async function createPayment(endpoint, payload) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'payment_failed');
  }
  return data;
}

function bindForms() {
  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactStatus');
  if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const company = document.getElementById('contactCompany').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const region = document.getElementById('contactRegion').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      try {
        await submitToBackend({
          sessionId: `contact_${Date.now()}`,
          initialDecision: 'contact_form',
          primaryChoice: company,
          outdoorChoice: region,
          email,
          note: `Name: ${name}\nCompany: ${company}\nRegion: ${region}\nMessage: ${message}`,
          journey: [{ step: 'contact_page', at: new Date().toISOString() }]
        });
        contactForm.reset();
        showStatus(contactStatus, translations[state.language].contactSuccess);
      } catch {
        showStatus(contactStatus, translations[state.language].contactError, true);
      }
    });
  }

  const checkoutForm = document.getElementById('checkoutForm');
  const checkoutStatus = document.getElementById('checkoutStatus');
  const quoteButton = document.getElementById('sendInquiryButton');
  const payPalButton = document.getElementById('payPalButton');
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const name = document.getElementById('checkoutName').value.trim();
      const company = document.getElementById('checkoutCompany').value.trim();
      const email = document.getElementById('checkoutEmail').value.trim();
      const notes = document.getElementById('checkoutNotes').value.trim();

      try {
        const data = await createPayment(SITE_CONFIG.stripeCheckoutEndpoint, {
          customer: { name, company, email, notes },
          cart: state.cart
        });
        if (data.url) {
          showStatus(checkoutStatus, translations[state.language].paymentConfigured);
          window.location.href = data.url;
          return;
        }
        showStatus(checkoutStatus, translations[state.language].paymentUnavailable, true);
      } catch {
        showStatus(checkoutStatus, translations[state.language].checkoutError, true);
      }
    });
  }

  if (payPalButton) {
    payPalButton.addEventListener('click', async () => {
      const checkoutStatus = document.getElementById('checkoutStatus');
      const name = document.getElementById('checkoutName')?.value.trim();
      const company = document.getElementById('checkoutCompany')?.value.trim();
      const email = document.getElementById('checkoutEmail')?.value.trim();
      const notes = document.getElementById('checkoutNotes')?.value.trim();

      try {
        const data = await createPayment(SITE_CONFIG.paypalCheckoutEndpoint, {
          customer: { name, company, email, notes },
          cart: state.cart
        });
        if (data.url) {
          showStatus(checkoutStatus, translations[state.language].paypalRedirecting);
          window.location.href = data.url;
          return;
        }
        showStatus(checkoutStatus, translations[state.language].paymentUnavailable, true);
      } catch {
        showStatus(checkoutStatus, translations[state.language].checkoutError, true);
      }
    });
  }

  if (quoteButton) {
    quoteButton.addEventListener('click', () => {
      showStatus(document.getElementById('checkoutStatus'), translations[state.language].quoteFlowReady);
    });
  }
}

function bindAiComposer() {
  const aiComposer = document.getElementById('aiComposer');
  const aiInput = document.getElementById('aiInput');
  if (!aiComposer || !aiInput) return;

  aiComposer.addEventListener('submit', async (event) => {
    event.preventDefault();
    const question = aiInput.value.trim();
    if (!question) return;
    aiInput.value = '';
    await handleAiPrompt(question);
  });
}

function init() {
  state.cart = getCart();
  setLanguage(state.language);
  highlightNav();
  updateHeaderCartCount();
  renderCheckout();
  bindForms();
  bindAiComposer();

  document.querySelectorAll('.add-to-cart').forEach((button) => {
    button.addEventListener('click', () => {
      state.cart.push({
        name: button.dataset.name || 'Product',
        price: Number(button.dataset.price || 0)
      });
      saveCart();
      updateHeaderCartCount();
      renderCheckout();
    });
  });

  document.querySelectorAll('.language-pill').forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.language || 'en'));
  });

  document.querySelectorAll('.quick-question').forEach((button) => {
    button.addEventListener('click', () => handleAiPrompt(button.dataset.question || button.textContent || ''));
  });

  document.querySelectorAll('[data-scroll-target]').forEach((button) => {
    button.addEventListener('click', () => {
      const target = document.querySelector(button.dataset.scrollTarget || '');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const aiToggle = document.getElementById('aiToggle');
  const aiPanel = document.getElementById('aiPanel');
  const aiClose = document.getElementById('aiClose');
  if (aiToggle && aiPanel) {
    aiToggle.textContent = 'AI Chat';
    aiToggle.title = 'Open AI assistant';
    aiToggle.addEventListener('click', () => aiPanel.classList.toggle('hidden'));
    setTimeout(() => {
      aiPanel.classList.remove('hidden');
      appendChat(state.language === 'zh'
        ? '欢迎来到 Logfresh。你可以直接问我产品适配、支付接入、物流或经销合作问题。'
        : state.language === 'es'
          ? 'Bienvenido a Logfresh. Puedes preguntarme sobre producto, pago, envio o cooperacion comercial.'
          : 'Welcome to Logfresh. You can ask about product fit, payment setup, shipping, or distributor cooperation.', 'ai');
    }, 500);
  }
  if (aiClose && aiPanel) {
    aiClose.textContent = '–';
    aiClose.title = 'Minimize';
    aiClose.addEventListener('click', () => aiPanel.classList.add('hidden'));
  }
}

init();
