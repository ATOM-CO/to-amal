/* À toi. Standalone browser bundle. */
(() => {
'use strict';
// rose.js
let roseCount = 0;

/** Original, layered botanical rose. Each petal unfolds independently. */
function mountRose(element, { autoplay = false } = {}) {
  const id = `botanical-${++roseCount}`;
  const petals = [
    { a: -121, x: 1.08, y: 1.11, t: 0, v: 0 },
    { a: -69, x: 1.01, y: 1.16, t: 70, v: 2 },
    { a: -15, x: 1.11, y: 1.09, t: 130, v: 1 },
    { a: 36, x: 1.02, y: 1.17, t: 190, v: 3 },
    { a: 87, x: 1.05, y: 1.08, t: 250, v: 0 },
    { a: 139, x: 1.12, y: 1.08, t: 310, v: 1 },
    { a: 190, x: 1.06, y: 1.1, t: 370, v: 2 },
    { a: -102, x: .87, y: .88, t: 390, v: 1 },
    { a: -42, x: .87, y: .89, t: 440, v: 3 },
    { a: 18, x: .86, y: .94, t: 490, v: 2 },
    { a: 79, x: .88, y: .91, t: 540, v: 0 },
    { a: 139, x: .87, y: .9, t: 590, v: 3 },
    { a: 200, x: .88, y: .88, t: 640, v: 1 },
    { a: -128, x: .65, y: .67, t: 680, v: 3 },
    { a: -57, x: .66, y: .69, t: 730, v: 0 },
    { a: 15, x: .64, y: .7, t: 780, v: 1 },
    { a: 88, x: .65, y: .68, t: 830, v: 2 },
    { a: 160, x: .66, y: .67, t: 880, v: 0 },
    { a: -94, x: .46, y: .49, t: 900, v: 2 },
    { a: -4, x: .46, y: .49, t: 940, v: 3 },
    { a: 86, x: .45, y: .5, t: 980, v: 1 },
    { a: 176, x: .46, y: .48, t: 1020, v: 0 },
  ];
  const shapes = [
    'M-4 48C-55 29-105-18-106-83C-108-127-94-165-59-177C-40-185-32-177-14-183C21-202 53-183 75-162C112-127 108-78 81-26C64 8 34 37-4 48Z',
    'M3 49C-43 33-84-5-101-64C-117-119-90-156-62-163C-42-166-43-187-16-191C20-197 39-181 58-176C96-166 118-123 103-79C86-23 47 26 3 49Z',
    'M-2 49C-51 29-91-18-102-69C-113-119-98-151-66-173C-44-186-22-173-2-182C28-195 54-181 77-156C116-114 107-70 80-22C59 13 30 37-2 49Z',
    'M0 48C-49 26-93-15-105-71C-114-116-104-150-72-166C-50-178-40-172-22-181C9-196 27-187 49-178C83-165 113-139 109-103C103-45 57 26 0 48Z',
  ];
  const rims = [
    'M-103-92C-105-133-86-161-59-170C-40-179-30-172-13-178C20-195 52-177 74-157',
    'M-99-83C-107-126-86-149-61-155C-39-161-40-180-15-184C18-190 39-174 57-170C82-163 98-144 102-120',
    'M-100-89C-103-125-88-150-64-165C-42-178-22-165-1-174C27-187 54-172 76-150',
    'M-103-88C-107-124-96-146-69-159C-49-171-38-164-20-174C8-189 27-180 49-171C76-161 96-144 101-126',
  ];
  element.classList.add('rose-art');
  element.innerHTML = `<svg class="botanical-rose" viewBox="0 0 700 740" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="${id}-stem" x1="0" x2="1"><stop stop-color="#303d2c"/><stop offset=".43" stop-color="#7b8151"/><stop offset=".7" stop-color="#515c38"/><stop offset="1" stop-color="#303c2b"/></linearGradient>
      <linearGradient id="${id}-leaf" x1="0" y1="1" x2=".7" y2="0"><stop stop-color="#283c2d"/><stop offset=".52" stop-color="#677347"/><stop offset="1" stop-color="#8e9064"/></linearGradient>
      <linearGradient id="${id}-leaf2" x1="0" x2="1" y2="1"><stop stop-color="#9b9a72"/><stop offset=".45" stop-color="#5c6944"/><stop offset="1" stop-color="#2c3b2b"/></linearGradient>
      <radialGradient id="${id}-petal0" cx=".51" cy="-.04" r="1.1" gradientTransform="translate(0 -.05) scale(1 1.05)"><stop stop-color="#cf6c77"/><stop offset=".19" stop-color="#b1465a"/><stop offset=".48" stop-color="#922d47"/><stop offset=".78" stop-color="#66162f"/><stop offset="1" stop-color="#350d1d"/></radialGradient>
      <radialGradient id="${id}-petal1" cx=".18" cy=".06" r="1.1"><stop stop-color="#d27a7e"/><stop offset=".25" stop-color="#af4356"/><stop offset=".57" stop-color="#85223d"/><stop offset=".85" stop-color="#4b1029"/><stop offset="1" stop-color="#31091b"/></radialGradient>
      <radialGradient id="${id}-petal2" cx=".9" cy=".09" r="1.05"><stop stop-color="#d07880"/><stop offset=".2" stop-color="#b64a62"/><stop offset=".52" stop-color="#922c49"/><stop offset=".82" stop-color="#671732"/><stop offset="1" stop-color="#340b21"/></radialGradient>
      <radialGradient id="${id}-petal3" cx=".49" cy=".05" r="1"><stop stop-color="#c55e6b"/><stop offset=".3" stop-color="#a33b50"/><stop offset=".6" stop-color="#7e203b"/><stop offset="1" stop-color="#3e0d23"/></radialGradient>
      <linearGradient id="${id}-rim" x1="0" x2="1"><stop stop-color="#e5a19c" stop-opacity=".1"/><stop offset=".37" stop-color="#edaaa6" stop-opacity=".68"/><stop offset=".7" stop-color="#d87c88" stop-opacity=".67"/><stop offset="1" stop-color="#eea9a4" stop-opacity=".06"/></linearGradient>
      <radialGradient id="${id}-heart"><stop stop-color="#250b19"/><stop offset=".7" stop-color="#4c1129"/><stop offset="1" stop-color="#76203c"/></radialGradient>
      <filter id="${id}-shadow" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#350b20" flood-opacity=".3"/></filter>
      <filter id="${id}-ground" x="-100%" y="-400%" width="300%" height="900%"><feGaussianBlur stdDeviation="7"/></filter>
    </defs>
    <ellipse class="rose-ground" cx="365" cy="713" rx="102" ry="6" fill="#3c3524" opacity=".09" filter="url(#${id}-ground)"/>
    <g class="rose-plant">
      <g class="rose-stem">
        <path d="M349 339C352 412 379 451 367 528C357 586 342 646 351 712L357 712C349 646 366 587 373 528C383 450 359 414 356 339Z" fill="url(#${id}-stem)"/>
        <path d="M371 531C405 497 429 490 452 482" fill="none" stroke="#616c43" stroke-width="4"/>
        <path d="M365 575C328 546 299 533 269 512" fill="none" stroke="#576341" stroke-width="4"/>
        <path d="M352 647C331 634 325 619 319 607" fill="none" stroke="#6e754c" stroke-width="2"/>
        <path d="M363 587L379 574L367 597Z" fill="#665a3a"/>
        <path d="M373 499L388 488L375 508Z" fill="#6a6142"/>
        <path d="M352 665L340 656L353 675Z" fill="#596140"/>
      </g>
      <g class="rose-leaf rose-leaf-right">
        <path d="M411 500C407 475 425 447 453 439L452 432L462 436L470 424L477 425L485 410L489 412L500 397L505 399L516 386C518 428 512 466 492 486L489 494L479 495L470 505L461 503L451 509C437 512 422 505 411 500Z" fill="url(#${id}-leaf)"/>
        <path d="M414 499C451 484 489 432 516 386" fill="none" stroke="#c0bb8e" stroke-width="1.2" opacity=".65"/>
        <g fill="none" stroke="#c0bb8e" stroke-width=".7" opacity=".37"><path d="M428 491L432 460M439 480L472 487M450 469L455 443M459 458L493 467M470 444L474 427M480 430L504 439M488 419L489 409"/></g>
        <path d="M415 501C440 505 455 500 470 490" fill="none" stroke="#26392a" stroke-width="2" opacity=".35"/>
      </g>
      <g class="rose-leaf rose-leaf-left">
        <path d="M306 540C315 515 293 478 270 468L268 459L258 459L249 445L242 446L229 433L224 436L207 420L200 423L187 415C197 463 217 505 244 526L251 534L261 535L269 544L278 541C290 547 297 544 306 540Z" fill="url(#${id}-leaf2)"/>
        <path d="M305 539C264 513 218 462 187 415" fill="none" stroke="#b9b88a" stroke-width="1.2" opacity=".68"/>
        <g fill="none" stroke="#c1c092" stroke-width=".7" opacity=".36"><path d="M291 529L290 493M279 517L252 526M265 502L265 470M253 489L226 498M240 475L240 447M226 457L204 459M214 441L214 428"/></g>
        <path d="M303 541C280 540 261 531 248 520" fill="none" stroke="#283a29" stroke-width="2" opacity=".4"/>
      </g>
      <g class="rose-sepals" fill="url(#${id}-leaf)">
        <path d="M353 376C326 383 303 368 290 337C315 345 337 352 353 376Z"/>
        <path d="M352 379C381 383 406 353 414 322C389 342 370 350 352 379Z"/>
        <path d="M351 378C337 361 336 323 350 304C360 327 366 351 351 378Z"/>
      </g>
      <g class="rose-corolla">
        ${petals.map((p, i) => {
          const layer = i < 7 ? 0 : i < 13 ? 1 : i < 18 ? 2 : 3;
          const budAngles = [-11, 10, -4, 14, -13, 5, -1];
          const budOffsets = [-9, 8, -2, 11, -8, 2, 0];
          return `<g class="rose-petal" style="--petal-angle:${p.a}deg;--petal-x:${p.x};--petal-y:${p.y};--petal-delay:${p.t}ms;--bud-angle:${budAngles[i % 7]}deg;--bud-offset:${budOffsets[i % 7]}px;--bud-top:${layer * 11}px;--bud-x:${.56 - layer * .075};--bud-y:${1.02 - layer * .08}"><g filter="url(#${id}-shadow)"><path d="${shapes[p.v]}" fill="url(#${id}-petal${p.v})"/><path d="${rims[p.v]}" fill="none" stroke="url(#${id}-rim)" stroke-width="2.2" stroke-linecap="round"/><path d="M-67-124C-77-79-43-14-7 29M48-145C76-104 50-33 16 15" fill="none" stroke="#e6a2a2" stroke-width=".7" opacity=".12"/><path d="M-59-146C-66-92-27-18-2 27M65-125C69-86 44-34 24-8" fill="none" stroke="#400c25" stroke-width="1" opacity=".17"/></g></g>`;
        }).join('')}
        <g class="rose-heart" transform="translate(350 280)">
          <ellipse rx="47" ry="44" fill="url(#${id}-heart)"/>
          <path d="M-32 10C-49-15-29-45-4-45C20-46 36-28 28-9C26-34-6-36-19-20C-34-5-21 18-3 17C-14 24-25 21-32 10Z" fill="#a03b53"/>
          <path d="M27-18C51 1 40 32 15 36C-10 41-25 23-19 7C-14 27 11 29 23 14C36-2 25-15 13-18C18-21 22-21 27-18Z" fill="#b14b5e"/>
          <path d="M-12-16C-3-30 19-24 21-8C22 5 11 17-2 15C11 10 15-1 9-9C2-17-6-13-7-6C-13-7-15-11-12-16Z" fill="#c65d6b"/>
          <path d="M-30-5C-35-24-18-40-4-39M28 1C31 18 15 30 5 29M-8-17C2-26 17-18 18-9" fill="none" stroke="#e29a98" stroke-width="1.2" opacity=".5"/>
        </g>
      </g>
    </g>
  </svg>`;
  let timer;
  let opening;
  let settle;
  let destroyed = false;
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cancelOpening = () => {
    clearTimeout(timer);
    if (settle) settle();
    settle = undefined;
    opening = undefined;
  };
  const open = () => {
    if (destroyed) return Promise.resolve();
    if (opening) return opening;
    if (element.classList.contains('is-open')) return Promise.resolve();
    element.classList.remove('is-resetting');
    element.classList.add('is-open');
    if (reducedMotion()) return Promise.resolve();
    opening = new Promise(resolve => {
      settle = resolve;
      // The last inner petal settles at 4.02s. Let the full bloom breathe.
      timer = setTimeout(() => {
        opening = undefined;
        settle = undefined;
        resolve();
      }, 4300);
    });
    return opening;
  };
  const reset = () => {
    cancelOpening();
    element.classList.add('is-resetting');
    element.classList.remove('is-open');
    void element.offsetWidth;
    element.classList.remove('is-resetting');
  };
  if (autoplay) timer = setTimeout(open, 180);
  return {
    open,
    replay() {
      reset();
      return open();
    },
    reset,
    destroy() {
      destroyed = true;
      cancelOpening();
      element.innerHTML = '';
      element.classList.remove('rose-art', 'is-open', 'is-resetting');
    },
  };
}


// music.js
/** The uploaded soundtrack plays locally, with honest browser-autoplay states. */
function setupMusic({ audio, buttons, onStateChange = () => {} }) {
  const controls = Array.from(buttons || []).filter(Boolean);
  const labels = {
    loading: 'Our song',
    playing: 'Music on',
    paused: 'Music off',
    blocked: 'Play our song',
    error: 'Music unavailable',
  };
  const mediaErrors = {
    1: { reason: 'interrupted', message: 'The song was interrupted. Refresh to try again.' },
    2: { reason: 'network', message: 'The song couldn’t load. Please check your connection.' },
    3: { reason: 'decode', message: 'This browser couldn’t read the song.' },
    4: { reason: 'unsupported', message: 'This browser couldn’t open the song.' },
  };
  let state = 'loading';
  let manuallyPaused = false;
  let destroyed = false;
  let attempt = 0;
  let failure = null;

  audio.volume = 0.45;
  audio.muted = false;
  audio.loop = true;
  audio.autoplay = true;
  audio.preload = 'auto';
  audio.setAttribute('playsinline', '');

  function setState(next, detail = null) {
    if (destroyed) return;
    if (next === 'error') failure = detail || failure;
    if (next === 'playing') failure = null;
    if (failure && next !== 'playing') next = 'error';
    state = next;
    for (const button of controls) {
      button.dataset.state = next;
      button.setAttribute('aria-pressed', String(next === 'playing'));
      button.setAttribute('aria-label', next === 'playing' ? 'Pause our song' : next === 'loading' ? 'Cancel song playback' : next === 'error' ? 'The song is unavailable' : 'Play our song');
      const label = button.querySelector('[data-music-label]');
      if (label) label.textContent = labels[next];
      if (failure) button.dataset.errorCode = String(failure.code);
      else delete button.dataset.errorCode;
    }
    onStateChange(next, failure);
  }

  function handleError() {
    const code = audio.error?.code || 'unknown';
    const detail = mediaErrors[code] || { reason: 'playback', message: 'The song couldn’t play. Refresh to try again.' };
    setState('error', { code, ...detail });
  }

  function tryStart() {
    if (destroyed || manuallyPaused) return Promise.resolve(false);
    if (failure || audio.error) {
      if (audio.error) handleError();
      else setState('error', failure);
      return Promise.resolve(false);
    }
    if (state === 'playing' && !audio.paused) return Promise.resolve(true);
    const currentAttempt = ++attempt;
    setState('loading');
    try {
      // Call synchronously, preserving the activation from a tap or keypress.
      const playback = audio.play();
      return Promise.resolve(playback).then(() => true, error => {
        if (destroyed || manuallyPaused || currentAttempt !== attempt) return false;
        if (error?.name === 'NotAllowedError') setState('blocked');
        else if (error?.name !== 'AbortError') {
          setState('error', {
            code: error?.name || 'playback',
            reason: 'playback',
            message: 'The song couldn’t play in this browser. Refresh to try again.',
          });
        }
        return false;
      });
    } catch (error) {
      if (error?.name === 'NotAllowedError') setState('blocked');
      else handleError();
      return Promise.resolve(false);
    }
  }

  function pause() {
    if (destroyed) return;
    manuallyPaused = true;
    attempt++;
    audio.pause();
    setState('paused');
  }

  function toggle() {
    if (destroyed) return;
    if (state === 'playing' || (state === 'loading' && !manuallyPaused)) {
      pause();
      return;
    }
    manuallyPaused = false;
    return tryStart();
  }

  function handlePlaying() {
    if (manuallyPaused) {
      audio.pause();
      setState('paused');
      return;
    }
    setState('playing');
  }

  function handlePause() {
    if (!destroyed) setState('paused');
  }

  function handleWaiting() {
    if (!manuallyPaused) setState('loading');
  }

  function removeGestureListeners() {
    document.removeEventListener('pointerdown', firstGesture);
    document.removeEventListener('keydown', firstGesture);
  }

  function firstGesture(event) {
    // Each sound button handles its own click, so a single tap never starts
    // playback in pointerdown and then immediately pauses it in click.
    if (controls.some(button => button.contains(event.target))) return;
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    removeGestureListeners();
    tryStart();
  }

  const audioEvents = [
    ['playing', handlePlaying],
    ['pause', handlePause],
    ['waiting', handleWaiting],
    ['error', handleError],
  ];
  for (const [name, handler] of audioEvents) audio.addEventListener(name, handler);
  for (const button of controls) button.addEventListener('click', toggle);
  document.addEventListener('pointerdown', firstGesture, { passive: true });
  document.addEventListener('keydown', firstGesture);
  tryStart();

  return {
    tryStart,
    toggle,
    pause,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      attempt++;
      removeGestureListeners();
      for (const [name, handler] of audioEvents) audio.removeEventListener(name, handler);
      for (const button of controls) button.removeEventListener('click', toggle);
      audio.pause();
    },
  };
}


// app.js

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

})();
