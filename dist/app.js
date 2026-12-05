import { mountRose } from './rose.js';
import { setupMusic } from './music.js';

const $ = selector => document.querySelector(selector);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const rose = mountRose($('#rose-art'), { autoplay: false });
const flowerButton = $('#flower-button');
const dialog = $('#poem-dialog');
const scroller = $('#poem-scroll');
const music = setupMusic({ audio: $('#soundtrack'), buttons: [$('#sound-toggle'), $('#poem-sound')] });
let closeTimer;
let blooming = false;
let bloomSequence = 0;
let hasBloomed = false;

function openPoem() {
  clearTimeout(closeTimer);
  dialog.classList.remove('closing');
  if (!dialog.open) dialog.showModal();
  $('#home').inert = true;
  document.body.style.overflow = 'hidden';
  scroller.scrollTop = 0;
  $('#reading-progress').style.width = '0%';
  requestAnimationFrame(() => $('#close-poem').focus({ preventScroll: true }));
  if (!reducedMotion.matches) {
    document.querySelectorAll('.poem-stanza').forEach(stanza => stanzaObserver.observe(stanza));
  }
}

const stanzaObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('stanza-arrived');
      stanzaObserver.unobserve(entry.target);
    }
  });
}, { root: scroller, threshold: .12 });
if (!reducedMotion.matches) document.querySelectorAll('.poem-stanza').forEach(stanza => stanza.classList.add('stanza-motion'));

function closePoem() {
  if (dialog.classList.contains('closing')) return;
  dialog.classList.add('closing');
  closeTimer = setTimeout(() => {
    dialog.close();
    dialog.classList.remove('closing');
    $('#home').inert = false;
    document.body.style.overflow = '';
    resetBloom();
    flowerButton.focus({ preventScroll: true });
  }, reducedMotion.matches ? 0 : 420);
}
flowerButton.addEventListener('click', () => bloomForYou(true));
$('#rose-art').addEventListener('click', () => bloomForYou(true));
$('#close-poem').addEventListener('click', closePoem);
$('#return-flower').addEventListener('click', closePoem);
dialog.addEventListener('cancel', event => { event.preventDefault(); closePoem(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && blooming) {
    resetBloom();
    return;
  }
  if (!dialog.open) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    closePoem();
  }
  if (event.key === 'Tab') {
    const focusable = [...dialog.querySelectorAll('button:not([disabled]), a[href], [tabindex="0"]')].filter(el => el.getClientRects().length && !el.closest('[hidden]'));
    const index = focusable.indexOf(document.activeElement);
    if (event.shiftKey && index <= 0) {
      event.preventDefault();
      focusable.at(-1)?.focus();
    } else if (!event.shiftKey && (index === -1 || index === focusable.length - 1)) {
      event.preventDefault();
      focusable[0]?.focus();
    }
  }
});

function resetBloom() {
  bloomSequence++;
  blooming = false;
  $('.hero').classList.remove('is-blooming');
  $('.flower-stage').classList.remove('has-bloomed');
  flowerButton.disabled = false;
  $('#replay-bloom').disabled = false;
  $('#bloom-message').textContent = '';
  rose.reset();
}

async function bloomForYou(revealPoem) {
  if (blooming) return;
  music.tryStart();
  if (hasBloomed && $('.flower-stage').classList.contains('has-bloomed') && revealPoem) {
    openPoem();
    return;
  }
  blooming = true;
  const sequence = ++bloomSequence;
  flowerButton.disabled = true;
  $('#replay-bloom').disabled = true;
  const stageBounds = $('.flower-stage').getBoundingClientRect();
  if (stageBounds.bottom > innerHeight || stageBounds.top < 0) {
    $('.flower-stage').scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'center' });
  }
  $('.hero').classList.add('is-blooming');
  $('#bloom-message').textContent = 'Some feelings take a moment to unfold.';
  await (hasBloomed ? rose.replay() : rose.open());
  if (sequence !== bloomSequence) return;
  hasBloomed = true;
  await new Promise(resolve => setTimeout(resolve, reducedMotion.matches ? 0 : 650));
  if (sequence !== bloomSequence) return;
  blooming = false;
  $('.hero').classList.remove('is-blooming');
  $('.flower-stage').classList.add('has-bloomed');
  flowerButton.disabled = false;
  $('#replay-bloom').disabled = false;
  $('#replay-bloom').innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 7a6 6 0 1 1-.1 6M4 3v4h4"/></svg> Watch it bloom again';
  $('#bloom-message').textContent = '';
  if (revealPoem) openPoem();
}
$('#replay-bloom').addEventListener('click', () => bloomForYou(false));

let scrollQueued = false;
scroller.addEventListener('scroll', () => {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => {
    const max = scroller.scrollHeight - scroller.clientHeight;
    $('#reading-progress').style.width = `${max > 0 ? Math.min(100, scroller.scrollTop / max * 100) : 100}%`;
    scrollQueued = false;
  });
}, { passive: true });

$('#promise-trigger').addEventListener('click', () => {
  $('#promise-trigger').setAttribute('aria-expanded', 'true');
  $('#promise-trigger').hidden = true;
  $('#promise-reveal').hidden = false;
  $('#promise-title').setAttribute('tabindex', '-1');
  $('#promise-title').focus({ preventScroll: true });
  setTimeout(() => $('#promise-reveal').scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'center' }), 60);
});

$('#save-letter').addEventListener('click', () => {
  const lines = [...document.querySelectorAll('.poem-stanza p')].map(p => p.innerText.trim()).join('\n\n');
  const letter = `À toi.\nYou, in every line.\n\nMy love,\n\n${lines}\n\nYours, in every lifetime.\n`;
  const url = URL.createObjectURL(new Blob([letter], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'A-poem-for-you.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  const button = $('#save-letter');
  const previous = button.innerHTML;
  button.textContent = 'Saved, with love ♡';
  setTimeout(() => { button.innerHTML = previous; }, 2500);
});

const stage = $('.flower-stage');
if (window.matchMedia('(pointer: fine)').matches && !reducedMotion.matches) {
  stage.addEventListener('pointermove', event => {
    const bounds = stage.getBoundingClientRect();
    const x = (event.clientX - bounds.left - bounds.width / 2) / bounds.width;
    const y = (event.clientY - bounds.top - bounds.height / 2) / bounds.height;
    $('#rose-art').style.transform = `translate(${x * 7}px, ${y * 5}px)`;
  });
  stage.addEventListener('pointerleave', () => { $('#rose-art').style.transform = ''; });
}

window.addEventListener('pagehide', () => {
  bloomSequence++;
});
