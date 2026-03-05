const actions = document.getElementById('actions');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const outdoorBtn = document.getElementById('outdoorBtn');
const gameBtn = document.getElementById('gameBtn');
const bothBtn = document.getElementById('bothBtn');
const forestBtn = document.getElementById('forestBtn');
const grassBtn = document.getElementById('grassBtn');
const gameContinueBtn = document.getElementById('gameContinueBtn');
const scene1 = document.getElementById('scene1');
const scene2 = document.getElementById('scene2');
const scene3 = document.getElementById('scene3');
const scene4 = document.getElementById('scene4');
const scene5 = document.getElementById('scene5');
const scene6 = document.getElementById('scene6');
const scene7 = document.getElementById('scene7');
const outdoorTitle = document.getElementById('outdoorTitle');
const tryAgainBtn = document.getElementById('tryAgainBtn');
const ribbonRain = document.getElementById('ribbonRain');
const sceneOptions = document.querySelectorAll('.scene-option[data-bg]');
const inviteForm = document.getElementById('inviteForm');
const emailInput = document.getElementById('emailInput');
const confirmEmailInput = document.getElementById('confirmEmailInput');
const noteInput = document.getElementById('noteInput');
const choiceSummary = document.getElementById('choiceSummary');
const emailError = document.getElementById('emailError');
const submitStatus = document.getElementById('submitStatus');

let dodgeEnabled = true;
let yesHandled = false;
let pickedPlan = '';
let outdoorChoice = '';
const sessionId = typeof crypto !== 'undefined' && crypto.randomUUID
  ? crypto.randomUUID()
  : `sid_${Date.now()}_${Math.floor(Math.random() * 1e6)}`;
const journey = [];

function recordEvent(step, value) {
  journey.push({
    step,
    value,
    at: new Date().toISOString()
  });
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max));
}

function showScene(target) {
  scene1.classList.add('hidden');
  scene2.classList.add('hidden');
  scene3.classList.add('hidden');
  scene4.classList.add('hidden');
  scene5.classList.add('hidden');
  scene6.classList.add('hidden');
  scene7.classList.add('hidden');
  target.classList.remove('hidden');
}

function resetNoButtonPosition() {
  noBtn.style.left = '68%';
  noBtn.style.top = '50%';
  noBtn.style.transform = 'translate(-50%, -50%)';
}

function createRibbonPiece() {
  const ribbon = document.createElement('span');
  ribbon.className = 'ribbon';
  ribbon.style.background = `hsl(${330 + Math.random() * 45} 86% ${62 + Math.random() * 10}%)`;
  ribbon.style.left = `${Math.random() * 100}vw`;
  ribbon.style.animationDuration = `${1.4 + Math.random() * 0.7}s`;
  ribbon.style.setProperty('--drift-start', `${-12 + Math.random() * 24}px`);
  ribbon.style.setProperty('--drift-end', `${-38 + Math.random() * 76}px`);
  ribbon.style.setProperty('--spin', `${Math.round(-300 + Math.random() * 600)}deg`);
  ribbonRain.appendChild(ribbon);
  setTimeout(() => ribbon.remove(), 2100);
}

function startRibbonRain() {
  for (let wave = 0; wave < 2; wave += 1) {
    setTimeout(() => {
      for (let i = 0; i < 6; i += 1) {
        createRibbonPiece();
      }
    }, wave * 120);
  }
}

function goToScene2() {
  if (yesHandled) return;
  yesHandled = true;
  dodgeEnabled = false;
  recordEvent('initial_decision', 'yes');
  setSceneBackground('');
  showScene(scene2);
  setTimeout(startRibbonRain, 300);
}

function pushNoButton(event) {
  if (!dodgeEnabled) return;

  const areaRect = actions.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  const centerX = btnRect.left + btnRect.width / 2;
  const centerY = btnRect.top + btnRect.height / 2;
  const awayX = centerX - event.clientX;
  const awayY = centerY - event.clientY;
  const distance = Math.hypot(awayX, awayY) || 1;

  const influenceRadius = 120;
  if (distance > influenceRadius) return;

  const strength = (influenceRadius - distance) / influenceRadius;
  const pushDistance = 90 * strength + 12;
  const jitter = (Math.random() - 0.5) * 10;
  const stepX = (awayX / distance) * pushDistance + jitter;
  const stepY = (awayY / distance) * pushDistance - jitter;

  const currentLeft = btnRect.left - areaRect.left;
  const currentTop = btnRect.top - areaRect.top;
  const margin = 6;
  const maxX = areaRect.width - btnRect.width - margin;
  const maxY = areaRect.height - btnRect.height - margin;

  noBtn.style.left = `${clamp(currentLeft + stepX, margin, maxX)}px`;
  noBtn.style.top = `${clamp(currentTop + stepY, margin, maxY)}px`;
  noBtn.style.transform = 'none';
}

function setSceneBackground(mode) {
  document.body.classList.remove('bg-forest', 'bg-game', 'bg-both');
  if (mode === 'forest') document.body.classList.add('bg-forest');
  if (mode === 'game') document.body.classList.add('bg-game');
  if (mode === 'both') document.body.classList.add('bg-both');
}

function openOutdoorScene(fromBoth) {
  outdoorTitle.textContent = fromBoth
    ? ':)太好了! 请先选择你更心意的户外场所：'
    : '你更喜欢哪个呢？';
  setSceneBackground('');
  showScene(scene4);
}

function openFormScene(choiceText) {
  pickedPlan = choiceText;
  choiceSummary.textContent = `你的选择：${choiceText}`;
  emailError.classList.add('hidden');
  submitStatus.classList.add('hidden');
  submitStatus.textContent = '';
  setSceneBackground('');
  showScene(scene6);
}

async function submitSelection() {
  const payload = {
    sessionId,
    initialDecision: 'yes',
    primaryChoice: pickedPlan,
    outdoorChoice,
    email: emailInput.value.trim(),
    note: noteInput.value.trim(),
    journey
  };

  const response = await fetch('/api/submissions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error('submit_failed');
  }
}

actions.addEventListener('mousemove', pushNoButton);
noBtn.addEventListener('mouseenter', pushNoButton);
yesBtn.addEventListener('click', goToScene2);

noBtn.addEventListener('click', () => {
  dodgeEnabled = false;
  recordEvent('initial_decision', 'no');
  setSceneBackground('');
  showScene(scene3);
});

tryAgainBtn.addEventListener('click', () => {
  recordEvent('retry', 'try_again');
  dodgeEnabled = true;
  yesHandled = false;
  pickedPlan = '';
  outdoorChoice = '';
  inviteForm.reset();
  emailError.classList.add('hidden');
  submitStatus.classList.add('hidden');
  submitStatus.textContent = '';
  setSceneBackground('');
  resetNoButtonPosition();
  showScene(scene1);
});

outdoorBtn.addEventListener('click', () => {
  recordEvent('primary_choice', 'go_out');
  openOutdoorScene(false);
});

gameBtn.addEventListener('click', () => {
  recordEvent('primary_choice', 'it_takes_two');
  pickedPlan = '双人成行';
  showScene(scene5);
});

bothBtn.addEventListener('click', () => {
  recordEvent('primary_choice', 'both');
  openOutdoorScene(true);
});

forestBtn.addEventListener('click', () => {
  outdoorChoice = '森林';
  recordEvent('outdoor_choice', 'forest');
  openFormScene(`户外：森林${pickedPlan === '双人成行' ? ' + 双人成行' : ''}`);
});

grassBtn.addEventListener('click', () => {
  outdoorChoice = '草原';
  recordEvent('outdoor_choice', 'grassland');
  openFormScene(`户外：草原${pickedPlan === '双人成行' ? ' + 双人成行' : ''}`);
});

gameContinueBtn.addEventListener('click', () => {
  recordEvent('game_continue', 'to_form');
  openFormScene('双人成行');
});

sceneOptions.forEach((button) => {
  button.addEventListener('mouseenter', () => setSceneBackground(button.dataset.bg));
  button.addEventListener('mouseleave', () => setSceneBackground(''));
});

inviteForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const email = emailInput.value.trim().toLowerCase();
  const confirmEmail = confirmEmailInput.value.trim().toLowerCase();

  if (email !== confirmEmail) {
    emailError.classList.remove('hidden');
    submitStatus.classList.add('hidden');
    return;
  }

  emailError.classList.add('hidden');
  recordEvent('submit_attempt', 'valid_email_confirmed');

  try {
    await submitSelection();
    recordEvent('submit_result', 'saved');
    showScene(scene7);
  } catch (error) {
    submitStatus.textContent = '提交失败，请稍后重试。';
    submitStatus.classList.remove('hidden');
  }
});
