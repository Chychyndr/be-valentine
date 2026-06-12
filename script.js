const card = document.querySelector('#card');
const yesBtn = document.querySelector('#yesBtn');
const noBtn = document.querySelector('#noBtn');
const moodText = document.querySelector('#moodText');
const subtitle = document.querySelector('#subtitle');
const smallNote = document.querySelector('#smallNote');
const final = document.querySelector('#final');
const closeFinalBtn = document.querySelector('#closeFinalBtn');
const particles = document.querySelector('#particles');

const maxRejects = 6;
const particleCount = 48;
const moodClasses = ['mood-1', 'mood-2', 'mood-3', 'mood-4', 'yes-takes-over', 'accepted'];
const confettiColors = ['#fff7f0', '#ffd2df', '#ff8fae', '#c9ddff', '#f5c86a'];

const noTexts = [
  'Are you sure?',
  'Really sure?',
  'Maybe think once more?',
  'What if I ask nicely?',
  'Yes grows bigger',
  'Only Yes remains'
];

const moods = [
  'Mood: hopeful',
  'Mood: holding flowers',
  'Mood: writing a tiny poem',
  'Mood: soft rain outside',
  'Mood: full romantic finale'
];

const subtitles = [
  'I made a tiny page because asking you normally felt too small.',
  'That was brave. The background is trying not to be dramatic.',
  'The page is pretending to be calm. It is not succeeding.',
  'The Yes button has started taking up a lot of emotional space.',
  'The whole screen is quietly voting for one answer.'
];

const notes = [
  'The No button is already nervous.',
  'It moved because it knows this is serious.',
  'The layout is holding a bouquet and shaking.',
  'There is less and less room for doubt.',
  'One more refusal and Yes takes over.'
];

let rejects = 0;
let noSafetyMoveTimer = 0;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function setMood() {
  document.body.classList.remove(...moodClasses);

  const moodLevel = clamp(rejects, 0, moods.length - 1);
  const yesTakesOver = rejects >= maxRejects;
  const yesScales = [1, 1.38, 1.82, 2.34, 2.9, 3.38];
  const coverScales = [0, 0.18, 0.3, 0.44, 0.62, 0.8];

  if (moodLevel > 0) document.body.classList.add(`mood-${moodLevel}`);
  if (yesTakesOver) document.body.classList.add('yes-takes-over');

  moodText.textContent = moods[moodLevel];
  subtitle.textContent = yesTakesOver
    ? 'Okay, the page has made an executive romantic decision.'
    : subtitles[moodLevel];
  smallNote.textContent = yesTakesOver
    ? 'No has retired. Yes is the whole plan now.'
    : notes[moodLevel];

  const yesScale = yesTakesOver ? 1 : yesScales[clamp(rejects, 0, yesScales.length - 1)];
  const coverScale = yesTakesOver ? 1 : coverScales[clamp(rejects, 0, coverScales.length - 1)];
  const yesTilt = rejects === 0 || yesTakesOver ? 0 : (rejects % 2 ? -2 : 2);
  yesBtn.style.setProperty('--yes-scale', yesScale);
  yesBtn.style.setProperty('--yes-tilt', `${yesTilt}deg`);
  document.body.style.setProperty('--yes-cover-scale', coverScale);

  noBtn.disabled = yesTakesOver;
  noBtn.setAttribute('aria-hidden', String(yesTakesOver));

  if (rejects >= 3 && !yesTakesOver) {
    card.classList.add('breaking');
    window.setTimeout(() => card.classList.remove('breaking'), 380);
  }
}

function moveNoButton() {
  if (rejects >= maxRejects) return;

  const stage = document.querySelector('#buttons');
  const stageRect = stage.getBoundingClientRect();
  const yesRect = yesBtn.getBoundingClientRect();
  const buttonWidth = noBtn.offsetWidth;
  const buttonHeight = noBtn.offsetHeight;
  const centerX = stageRect.width / 2 - buttonWidth / 2;
  const centerY = stageRect.height / 2 - buttonHeight / 2;
  const positions = [
    { x: 138, y: 8 },
    { x: -126, y: 74 },
    { x: 118, y: 112 },
    { x: -118, y: 12 },
    { x: 28, y: 138 },
    { x: 150, y: 82 }
  ];
  const maxX = Math.max(0, stageRect.width - buttonWidth);
  const maxY = Math.max(0, stageRect.height - buttonHeight);
  const chosen = positions
    .map((offset) => ({
      x: clamp(centerX + offset.x, 0, maxX),
      y: clamp(centerY + offset.y, 0, maxY)
    }))
    .find((position) => {
      const candidate = {
        left: stageRect.left + position.x,
        right: stageRect.left + position.x + buttonWidth,
        top: stageRect.top + position.y,
        bottom: stageRect.top + position.y + buttonHeight
      };
      return !rectsOverlap(candidate, padRect(yesRect, 14));
    }) || { x: maxX, y: maxY };

  noBtn.classList.add('running');
  noBtn.style.left = `${chosen.x}px`;
  noBtn.style.top = `${chosen.y}px`;
}

function padRect(rect, padding) {
  return {
    left: rect.left - padding,
    right: rect.right + padding,
    top: rect.top - padding,
    bottom: rect.bottom + padding
  };
}

function rectsOverlap(first, second) {
  return !(
    first.right < second.left ||
    first.left > second.right ||
    first.bottom < second.top ||
    first.top > second.bottom
  );
}

function reject() {
  if (rejects >= maxRejects) return;

  rejects += 1;
  noBtn.textContent = noTexts[Math.min(rejects - 1, noTexts.length - 1)];
  setMood();

  if (rejects < maxRejects) {
    moveNoButton();
    window.clearTimeout(noSafetyMoveTimer);
    noSafetyMoveTimer = window.setTimeout(moveNoButton, 460);
  }
}

function burst(amount = 48) {
  for (let i = 0; i < amount; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.setProperty('--drift', `${Math.random() * 160 - 80}px`);
    piece.style.setProperty('--fall-time', `${Math.random() * 1.4 + 1.8}s`);
    piece.style.setProperty('--confetti-color', confettiColors[i % confettiColors.length]);
    piece.style.opacity = `${Math.random() * 0.55 + 0.35}`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    document.body.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove());
  }
}

function createBackgroundParticles() {
  if (!particles) return;

  const fragment = document.createDocumentFragment();

  for (let i = 0; i < particleCount; i += 1) {
    const item = document.createElement('span');
    item.className = 'particle';
    item.style.setProperty('--x', `${Math.random() * 100}%`);
    item.style.setProperty('--size', `${7 + Math.random() * 14}px`);
    item.style.setProperty('--duration', `${15 + Math.random() * 18}s`);
    item.style.setProperty('--delay', `${Math.random() * -28}s`);
    item.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
    item.style.setProperty('--r', `${Math.random() * 70 - 35}deg`);
    item.style.setProperty('--alpha', `${0.2 + Math.random() * 0.4}`);
    fragment.appendChild(item);
  }

  particles.appendChild(fragment);
}

function sayYes() {
  document.body.classList.remove('yes-takes-over');
  document.body.classList.add('accepted');
  noBtn.classList.remove('running');
  card.classList.add('hidden');
  final.classList.remove('hidden');
  burst(96);
}

function closeFinal() {
  window.clearTimeout(noSafetyMoveTimer);
  rejects = 0;
  noBtn.textContent = 'No';
  noBtn.disabled = false;
  noBtn.setAttribute('aria-hidden', 'false');
  noBtn.classList.remove('running');
  noBtn.removeAttribute('style');
  yesBtn.removeAttribute('style');
  document.body.classList.remove(...moodClasses);
  document.body.style.removeProperty('--yes-cover-scale');
  setMood();
  final.classList.add('hidden');
  card.classList.remove('hidden');
}

noBtn.addEventListener('click', reject);
yesBtn.addEventListener('click', sayYes);
closeFinalBtn.addEventListener('click', closeFinal);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !final.classList.contains('hidden')) {
    closeFinal();
  }
});

createBackgroundParticles();
setMood();
