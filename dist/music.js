/** The uploaded soundtrack plays locally, with honest browser-autoplay states. */
export function setupMusic({ audio, buttons, onStateChange = () => {} }) {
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
