/* PELDRA v1.2 — automatic cinematic intro soundtrack.
   Audio starts on page load where autoplay is allowed. If the browser blocks
   autoplay, it starts on the visitor's first tap/key interaction. No toggle. */
(() => {
  "use strict";
  const intro = document.getElementById("intro");
  if (!intro) return;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  let context;
  let master;
  let started = false;
  let starting = false;

  function buildSoundtrack() {
    if (started || !context || context.state !== "running") return;
    started = true;
    starting = false;

    master = context.createGain();
    master.gain.setValueAtTime(0.0001, context.currentTime);
    master.gain.linearRampToValueAtTime(0.16, context.currentTime + 0.9);
    master.connect(context.destination);

    // Original, soft cinematic progression: warm pads with a gentle arpeggio.
    chord([130.81, 164.81, 196.00, 261.63], 0.0, 2.1);
    chord([116.54, 146.83, 174.61, 233.08], 1.8, 2.0);
    chord([87.31, 130.81, 174.61, 220.00], 3.5, 2.2);
    chord([130.81, 164.81, 196.00, 261.63, 329.63], 5.4, 1.5);

    const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99];
    melody.forEach((hz, i) => pluck(hz, 0.45 + i * 0.62));

    // Fade the music naturally as the intro gives way to the app.
    const fadeAt = context.currentTime + 6.25;
    master.gain.setValueAtTime(0.16, fadeAt);
    master.gain.linearRampToValueAtTime(0.0001, fadeAt + 1.1);
    window.setTimeout(() => {
      if (context && context.state !== "closed") context.close().catch(() => {});
    }, 7900);
  }

  function chord(frequencies, delay, duration) {
    frequencies.forEach((hz, index) => {
      const osc = context.createOscillator();
      const amp = context.createGain();
      const start = context.currentTime + delay + index * 0.035;
      osc.type = index < 2 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(hz, start);
      amp.gain.setValueAtTime(0.0001, start);
      amp.gain.linearRampToValueAtTime(index < 2 ? 0.055 : 0.025, start + 0.45);
      amp.gain.setValueAtTime(index < 2 ? 0.055 : 0.025, start + duration - 0.45);
      amp.gain.linearRampToValueAtTime(0.0001, start + duration);
      osc.connect(amp);
      amp.connect(master);
      osc.start(start);
      osc.stop(start + duration + 0.04);
    });
  }

  function pluck(hz, delay) {
    const osc = context.createOscillator();
    const amp = context.createGain();
    const start = context.currentTime + delay;
    osc.type = "sine";
    osc.frequency.setValueAtTime(hz, start);
    amp.gain.setValueAtTime(0.0001, start);
    amp.gain.linearRampToValueAtTime(0.035, start + 0.025);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);
    osc.connect(amp);
    amp.connect(master);
    osc.start(start);
    osc.stop(start + 0.58);
  }

  function attemptPlayback(fromGesture) {
    if (started || starting) return;
    try {
      context = context || new AudioContextClass();
      if (context.state === "running") {
        buildSoundtrack();
      } else if (fromGesture && context.state === "suspended") {
        starting = true;
        context.resume().then(() => {
          if (context.state === "running") buildSoundtrack();
          else starting = false;
        }).catch(() => { starting = false; });
      }
    } catch (_) {
      starting = false;
    }
  }

  // Try autoplay, then retry on the first real user interaction if blocked.
  attemptPlayback(false);
  const unlock = () => {
    attemptPlayback(true);
    if (started) {
      window.removeEventListener("pointerdown", unlock, true);
      window.removeEventListener("touchstart", unlock, true);
      window.removeEventListener("keydown", unlock, true);
    }
  };
  window.addEventListener("pointerdown", unlock, true);
  window.addEventListener("touchstart", unlock, true);
  window.addEventListener("keydown", unlock, true);
})();