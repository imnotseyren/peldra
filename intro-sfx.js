/* PELDRA v1.2 — automatic intro soundtrack.
   The first tap/key starts the intro and its music together. This is required
   by mobile browser autoplay rules; there is no sound toggle. */
(() => {
  "use strict";
  const intro = document.getElementById("intro");
  if (!intro) return;
  let started = false;

  function startIntroWithMusic() {
    if (started) return;
    started = true;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (Audio) {
      try {
        const ctx = new Audio();
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.0001, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 0.8);
        master.connect(ctx.destination);

        function chord(freqs, offset, duration) {
          freqs.forEach((hz, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const t = ctx.currentTime + offset + i * 0.035;
            osc.type = i < 2 ? "sine" : "triangle";
            osc.frequency.setValueAtTime(hz, t);
            gain.gain.setValueAtTime(0.0001, t);
            gain.gain.linearRampToValueAtTime(i < 2 ? 0.075 : 0.04, t + 0.35);
            gain.gain.setValueAtTime(i < 2 ? 0.075 : 0.04, t + duration - 0.35);
            gain.gain.linearRampToValueAtTime(0.0001, t + duration);
            osc.connect(gain); gain.connect(master);
            osc.start(t); osc.stop(t + duration + 0.03);
          });
        }
        function note(hz, offset) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const t = ctx.currentTime + offset;
          osc.type = "sine"; osc.frequency.setValueAtTime(hz, t);
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(0.055, t + 0.025);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
          osc.connect(gain); gain.connect(master);
          osc.start(t); osc.stop(t + 0.68);
        }

        chord([130.81,164.81,196.00,261.63],0,2.3);
        chord([116.54,146.83,174.61,233.08],1.8,2.3);
        chord([87.31,130.81,174.61,220.00],3.6,2.2);
        chord([130.81,164.81,196.00,261.63,329.63],5.4,1.8);
        [523.25,659.25,783.99,659.25,587.33,523.25,659.25,783.99,880.00]
          .forEach((hz,i)=>note(hz,0.35+i*0.62));

        const fade = ctx.currentTime + 6.3;
        master.gain.setValueAtTime(0.22,fade);
        master.gain.linearRampToValueAtTime(0.0001,fade+1.0);
        window.setTimeout(()=>{ if(ctx.state!=="closed") ctx.close().catch(()=>{}); },7600);
      } catch (_) {}
    }
    window.dispatchEvent(new Event("peldra-intro-started"));
  }

  // One required start gesture makes the music reliable on phones.
  const begin = () => {
    startIntroWithMusic();
    window.removeEventListener("pointerdown", begin, true);
    window.removeEventListener("touchstart", begin, true);
    window.removeEventListener("keydown", begin, true);
  };
  window.addEventListener("pointerdown", begin, true);
  window.addEventListener("touchstart", begin, true);
  window.addEventListener("keydown", begin, true);
})();