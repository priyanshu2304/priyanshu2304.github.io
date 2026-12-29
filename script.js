const calm = matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('.site-header');

// Phone menu
const menuButton = document.querySelector('.menu-button');
function setMenu(open) {
  header.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? 'Close' : 'Menu';
}
menuButton.addEventListener('click', () => setMenu(!header.classList.contains('open')));
document.querySelector('#nav').addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});

// Header: show the name once the big one has scrolled away
new IntersectionObserver(([entry]) => {
  header.classList.toggle('scrolled', !entry.isIntersecting);
}, { rootMargin: '-72px 0px 0px' }).observe(document.querySelector('h1'));

// Underline the current section in the menu
const links = new Map([...document.querySelectorAll('#nav a')].map((a) => [a.hash.slice(1), a]));
const spy = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const link = links.get(entry.target.id);
    if (entry.isIntersecting) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}, { rootMargin: '-40% 0px -59% 0px' });
links.forEach((_, id) => spy.observe(document.getElementById(id)));

// Fade sections in as they arrive
if (!calm.matches) {
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('shown');
      entry.target.classList.remove('waiting');
      reveal.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) {
      el.classList.add('waiting');
      reveal.observe(el);
    }
  });
}

// "Follow a tap": a dot travels through the three layers and back
const drawing = document.querySelector('.drawing');
const caption = document.querySelector('#caption');
const steps = [
  { layer: 1, text: 'Someone taps a button.' },
  { layer: 2, text: 'The system works out what to do.' },
  { layer: 3, text: 'The data is found or saved.' },
  { layer: 1, text: 'The answer is back on screen.' },
  { layer: 0, text: caption.textContent },
];
let timers = [];
function followTap() {
  timers.forEach(clearTimeout);
  timers = steps.map(({ layer, text }, i) => setTimeout(() => {
    drawing.dataset.step = (i + 1) % steps.length;
    caption.textContent = text;
    drawing.querySelectorAll('.layer').forEach((el) => {
      el.classList.toggle('on', Number(el.dataset.layer) === layer);
    });
  }, i * 1700));
}
document.querySelector('#follow').addEventListener('click', followTap);
if (!calm.matches) timers = [setTimeout(followTap, 1900)];

// Write the introduction from the two fields. Empty fields are left out, so
// nothing unfinished can be copied.
const nameField = document.querySelector('#their-name');
const needField = document.querySelector('#their-need');
function writeMessage() {
  const name = nameField.value.trim();
  const need = needField.value.trim().replace(/[.!?,\s]+$/, '');
  message.textContent = `Hi${name ? ` ${name}` : ''}, meet Priyanshu, a software engineer who builds websites, apps and the systems behind them. `
    + (need ? `You mentioned ${need}, so I thought you two should talk.` : 'I thought you two should talk.')
    + ' WhatsApp: +91 81016 94458';
}

// Copy the introduction message
const copyLabel = document.querySelector('#copy span');
const message = document.querySelector('#message');
let copyTimer;
nameField.addEventListener('input', writeMessage);
needField.addEventListener('input', writeMessage);
writeMessage();
function selectAndCopy() {
  const range = document.createRange();
  range.selectNodeContents(message);
  getSelection().removeAllRanges();
  getSelection().addRange(range);
  try { return document.execCommand('copy'); } catch { return false; }
}
document.querySelector('#copy').addEventListener('click', async () => {
  let copied = true;
  try { await navigator.clipboard.writeText(message.textContent.trim()); } catch { copied = selectAndCopy(); }
  copyLabel.textContent = copied ? 'Message copied' : 'Text selected, now copy it';
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => { copyLabel.textContent = 'Copy message'; }, 2800);
});
