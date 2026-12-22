/* PELDRA v1.1 — optional, synthesized intro sound effects.
   Audio starts only after the visitor explicitly enables it. No external audio files. */
(() => {
  "use strict";
  const button = document.getElementById("introSoundToggle");
  const intro = document.getElementById("intro");
  if (!button || !intro) return;

  let enabled = false;
  let context = null;
  let endingPlayed = false;

  function getAudioContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!context) context = new AudioContextClass();
    if (context.state === "suspended") context.resume();
    return context;
  }

  function chime(notes, startDelay = 0) {
    const audio = getAudioContext();
    if (!audio || !enabled) return;
    const start = audio.currentTime + startDelay;
    notes.forEach((note, index) => {
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      const at = start + index * 0.19;
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(note, at);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.055, at + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.62);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start(at);
      oscillator.stop(at + 0.65);
    });
  }

  button.addEventListener("click", () => {
    enabled = !enabled;
    button.setAttribute("aria-pressed", String(enabled));
    button.innerHTML = enabled
      ? '<span aria-hidden="true">♫</span> Sound on'
      : '<span aria-hidden="true">♫</span> Sound off';
    if (enabled) chime([523.25, 659.25, 783.99, 1046.5]);
  });

  window.setTimeout(() => {
    if (enabled && !endingPlayed && !intro.classList.contains("hidden")) {
      endingPlayed = true;
      chime([783.99, 1046.5, 1318.51]);
    }
  }, 5200);
})();