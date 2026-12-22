/* PELDRA v1.1 — automatic intro soundscape.
   Browsers may block audio until the first user interaction. If so, the
   soundscape starts automatically on that first interaction, with no toggle. */
(() => {
  "use strict";
  const intro = document.getElementById("intro");
  if (!intro) return;

  let context = null;
  let started = false;
  let endingPlayed = false;
  let master = null;

  function startSoundscape() {
    if (started) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    try {
      context = context || new AudioContextClass();
      if (context.state === "suspended") context.resume();
      master = context.createGain();
      master.gain.value = 0.12;
      master.connect(context.destination);
      started = true;
      playChord([261.63, 329.63, 392.00, 523.25], 0, 2.8);
      playChord([293.66, 369.99, 440.00, 587.33], 1.65, 2.8);
      playChord([349.23, 440.00, 523.25, 659.25], 3.3, 2.5);
      window.setTimeout(() => {
        if (started && !endingPlayed && !intro.classList.contains("hidden")) {
          endingPlayed = true;
          playChord([392.00, 493.88, 587.33, 783.99], 0, 1.8);
        }
      }, 5100);
    } catch (_) {
      // Audio support is browser-dependent; the intro itself remains usable.
    }
  }

  function playChord(frequencies, delay, duration) {
    if (!context || !master) return;
    const base = context.currentTime + delay;
    frequencies.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const startAt = base + index * 0.075;
      oscillator.type = index === 0 ? "sine" : "triangle";
      oscillator.frequency.setValueAtTime(frequency, startAt);
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(index === 0 ? 0.12 : 0.045, startAt + 0.35);
      gain.gain.setValueAtTime(index === 0 ? 0.12 : 0.045, startAt + duration - 0.65);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start(startAt);
      oscillator.stop(startAt + duration + 0.03);
    });
  }

  // Attempt immediately. If autoplay is blocked, browser policy permits
  // playback after the visitor's first normal interaction with the page.
  startSoundscape();
  if (!started) {
    const unlock = () => {
      startSoundscape();
      if (started) {
        window.removeEventListener("pointerdown", unlock, true);
        window.removeEventListener("keydown", unlock, true);
        window.removeEventListener("touchstart", unlock, true);
      }
    };
    window.addEventListener("pointerdown", unlock, true);
    window.addEventListener("keydown", unlock, true);
    window.addEventListener("touchstart", unlock, true);
  }
})();