
// =====================================================
// PELDRA FIRST ENCOUNTER — v1.0
// 60-second cinematic introduction + interactive demo
// No localStorage, sessionStorage, cookies, or backend.
// =====================================================

(() => {
  "use strict";

  if (window.PELDRA_FIRST_ENCOUNTER) return;

  const scenes = [
    {
      duration: 5000,
      eyebrow: "A new way to explore knowledge",
      html: `
        <div class="pi-logo">PELDRA</div>
        <div class="pi-motto">LEARN. DEVELOP. DISCOVER. ACHIEVE.</div>
      `
    },
    {
      duration: 10000,
      eyebrow: "Introducing PELDRA",
      title: "Knowledge deserves a place to grow.",
      copy: `PELDRA is a learning platform designed to bring
        education, learning, development, research, and achievement
        together in one organized environment.`
    },
    {
      duration: 10000,
      eyebrow: "Our purpose",
      title: "Learning should go beyond memorization.",
      copy: `Our goal is to make knowledge easier to explore,
        understand, organize, and apply — helping learners
        develop skills and discover new ideas.`
    },
    {
      duration: 7000,
      eyebrow: "The creator",
      title: "An idea brought to life.",
      copy: `PELDRA was created by <span class="pi-accent">
        Seyren Grey</span>, under the ZORION working brand,
        with the ambition of building a more connected
        learning experience.`
    },
    {
      duration: 11000,
      eyebrow: "Explore the platform",
      title: "A place for learning and discovery.",
      html: `
        <div class="pi-feature-list">
          <div class="pi-feature">
            <strong>Learning Center</strong>
            <span>Explore subjects, topics, and lessons.</span>
          </div>
          <div class="pi-feature">
            <strong>Reviewers</strong>
            <span>Organize study materials and notes.</span>
          </div>
          <div class="pi-feature">
            <strong>Quizzes</strong>
            <span>Practice and check your understanding.</span>
          </div>
          <div class="pi-feature">
            <strong>Future developments</strong>
            <span>More tools and learning experiences are planned.</span>
          </div>
        </div>
      `
    },
    {
      duration: 7000,
      eyebrow: "The road ahead",
      title: "Still growing. Still developing.",
      copy: `PELDRA is currently under development.
        Features are being built and connected.
        The public release date will be announced
        when the platform is ready.`
    },
    {
      duration: 7000,
      eyebrow: "A first look",
      title: "Discover what PELDRA can become.",
      copy: `Explore a preview of the learning experience.
        Try sample content and interact with a demonstration
        before creating an account.`
    },
    {
      duration: 3000,
      eyebrow: "",
      html: `
        <div class="pi-logo">PELDRA</div>
        <h1 style="margin-top:25px">Welcome to PELDRA.</h1>
        <p class="pi-copy">Your journey starts here.</p>
      `
    }
  ];

  const totalDuration = scenes.reduce(
    (sum, scene) => sum + scene.duration, 0
  );

  let root;
  let sceneIndex = 0;
  let sceneTimer = null;
  let progressTimer = null;
  let startedAt = 0;
  let elapsedBeforePause = 0;
  let audioContext = null;
  let masterGain = null;
  let oscillators = [];
  let soundEnabled = false;
  let closed = false;
  let currentMode = "intro";
  let questionAnswered = false;

  function createMarkup() {
    root = document.createElement("div");
    root.id = "peldra-first-encounter";

    root.innerHTML = `
      <div class="pi-bg" aria-hidden="true">
        <div class="pi-glow"></div>
        <div class="pi-glow"></div>
      </div>

      <div class="pi-shell">
        <header class="pi-topbar">
          <div class="pi-mini-brand">PELDRA</div>

          <div class="pi-controls">
            <button class="pi-control" data-action="sound"
              aria-label="Enable sound">Sound off</button>

            <input class="pi-volume" type="range"
              min="0" max="100" value="35"
              aria-label="Sound volume">

            <button class="pi-control" data-action="skip">
              Skip
            </button>
          </div>
        </header>

        <main class="pi-main">
          <div class="pi-scenes"></div>

          <section class="pi-demo pi-hidden" aria-live="polite">
            <div class="pi-demo-heading">
              <div class="pi-eyebrow">Interactive preview</div>
              <h1 class="pi-title">Explore PELDRA.</h1>
              <p class="pi-copy">
                This is a demonstration using sample content.
                Your demo activity is temporary and is not saved.
              </p>
            </div>

            <div class="pi-demo-card">
              <div class="pi-eyebrow">Sample subject</div>
              <h3>Science</h3>
              <p>
                Science is the systematic study of the natural
                world through observation, investigation,
                and evidence.
              </p>
              <p><strong>Sample topic:</strong> The Solar System</p>
            </div>

            <div class="pi-demo-card">
              <div class="pi-eyebrow">Sample lesson</div>
              <h3>What is the Solar System?</h3>
              <p>
                The Solar System consists of the Sun and the
                objects that orbit it, including planets,
                moons, asteroids, and comets.
              </p>
              <p>
                <strong>Key idea:</strong> The Sun's gravity
                keeps the planets in orbit.
              </p>
            </div>

            <div class="pi-demo-card">
              <div class="pi-eyebrow">Try a sample quiz</div>
              <h3>Which object is at the center of our Solar System?</h3>

              <div class="pi-demo-options">
                <button class="pi-demo-option" data-answer="wrong">
                  A. Earth
                </button>
                <button class="pi-demo-option" data-answer="correct">
                  B. The Sun
                </button>
                <button class="pi-demo-option" data-answer="wrong">
                  C. The Moon
                </button>
                <button class="pi-demo-option" data-answer="wrong">
                  D. Jupiter
                </button>
                <button class="pi-demo-option" data-answer="wrong">
                  E. Mars
                </button>
              </div>

              <div class="pi-demo-feedback" aria-live="polite">
                Choose an answer to see the explanation.
              </div>
            </div>

            <div class="pi-demo-actions">
              <button class="pi-button" data-action="replay">
                Replay introduction
              </button>
              <button class="pi-primary" data-action="enter">
                Enter PELDRA
              </button>
            </div>
          </section>
        </main>

        <div class="pi-progress-wrap">
          <div class="pi-progress-meta">
            <span class="pi-status">INTRODUCTION</span>
            <span class="pi-time">00:00 / 01:00</span>
          </div>
          <div class="pi-progress">
            <div class="pi-progress-fill"></div>
          </div>
        </div>

        <footer class="pi-bottom">
          <span>PELDRA · Learn. Develop. Discover. Achieve.</span>
          <span class="pi-scene-count">01 / 08</span>
        </footer>
      </div>
    `;

    document.body.appendChild(root);
  }

  function renderScene(index) {
    const container = root.querySelector(".pi-scenes");
    const scene = scenes[index];

    const previous = container.querySelector(".pi-scene");

    if (previous) {
      previous.classList.add("pi-exit");
      setTimeout(() => {
        if (previous.parentNode) previous.remove();
      }, 550);
    }

    const section = document.createElement("section");
    section.className = "pi-scene pi-active";

    let content = "";

    if (scene.eyebrow) {
      content += `<div class="pi-eyebrow">${scene.eyebrow}</div>`;
    }

    if (scene.title) {
      content += `<h1 class="pi-title">${scene.title}</h1>`;
    }

    if (scene.copy) {
      content += `<p class="pi-copy">${scene.copy}</p>`;
    }

    if (scene.html) {
      content += scene.html;
    }

    section.innerHTML = content;
    container.appendChild(section);

    root.querySelector(".pi-scene-count").textContent =
      `${String(index + 1).padStart(2, "0")} / 08`;

    root.querySelector(".pi-status").textContent =
      index === 7 ? "WELCOME" : "INTRODUCTION";

    if (index === 7) {
      root.querySelector('[data-action="skip"]').textContent = "Continue";
    }
  }

  function updateProgress() {
    if (currentMode !== "intro") return;

    const elapsed = Math.min(
      totalDuration,
      elapsedBeforePause + (Date.now() - startedAt)
    );

    const percent = (elapsed / totalDuration) * 100;

    root.querySelector(".pi-progress-fill").style.width =
      `${percent}%`;

    const seconds = Math.floor(elapsed / 1000);
    root.querySelector(".pi-time").textContent =
      `00:${String(seconds).padStart(2, "0")} / 01:00`;
  }

  function scheduleScene() {
    if (sceneIndex >= scenes.length - 1) {
      finishIntroduction();
      return;
    }

    sceneTimer = setTimeout(() => {
      sceneIndex++;
      renderScene(sceneIndex);
      playTransitionSound();
      scheduleScene();
    }, scenes[sceneIndex].duration);
  }

  function startIntroduction() {
    clearTimeout(sceneTimer);
    clearInterval(progressTimer);

    currentMode = "intro";
    sceneIndex = 0;
    elapsedBeforePause = 0;
    startedAt = Date.now();
    questionAnswered = false;

    root.querySelector(".pi-scenes").innerHTML = "";
    root.querySelector(".pi-demo").classList.add("pi-hidden");
    root.querySelector(".pi-scenes").classList.remove("pi-hidden");
    root.querySelector(".pi-progress-wrap").classList.remove("pi-hidden");
    root.querySelector(".pi-bottom").classList.remove("pi-hidden");

    root.querySelector('[data-action="skip"]').textContent = "Skip";

    renderScene(0);
    playTransitionSound();
    scheduleScene();

    progressTimer = setInterval(updateProgress, 100);
  }

  function finishIntroduction() {
    clearTimeout(sceneTimer);
    clearInterval(progressTimer);

    currentMode = "demo";

    root.querySelector(".pi-scenes").classList.add("pi-hidden");
    root.querySelector(".pi-demo").classList.remove("pi-hidden");
    root.querySelector(".pi-progress-wrap").classList.add("pi-hidden");
    root.querySelector(".pi-bottom").classList.add("pi-hidden");

    root.querySelector(".pi-status").textContent = "DEMO";
    root.querySelector(".pi-time").textContent = "COMPLETE";

    root.querySelector('[data-action="skip"]').textContent = "Close";
  }

  function skipIntroduction() {
    if (currentMode === "intro") {
      finishIntroduction();
    } else {
      enterPlatform();
    }
  }

  // -----------------------------------------------------
  // ORIGINAL SYNTHESIZED AMBIENT AUDIO
  // Audio starts only after the visitor enables it.
  // -----------------------------------------------------

  function enableAudio() {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
      root.querySelector('[data-action="sound"]').textContent =
        "Audio unavailable";
      return;
    }

    if (!audioContext) {
      audioContext = new AudioContextClass();

      masterGain = audioContext.createGain();
      masterGain.gain.value = 0;
      masterGain.connect(audioContext.destination);

      const frequencies = [110, 164.81, 220];

      frequencies.forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        gain.gain.value = index === 0 ? .18 : .07;

        oscillator.connect(gain);
        gain.connect(masterGain);
        oscillator.start();

        oscillators.push(oscillator);
      });
    }

    audioContext.resume();

    const volume =
      Number(root.querySelector(".pi-volume").value) / 100;

    masterGain.gain.cancelScheduledValues(audioContext.currentTime);
    masterGain.gain.setTargetAtTime(
      volume * .22,
      audioContext.currentTime,
      .8
    );

    soundEnabled = true;

    root.querySelector('[data-action="sound"]').textContent =
      "Sound on";
  }

  function disableAudio() {
    if (audioContext && masterGain) {
      masterGain.gain.setTargetAtTime(
        0,
        audioContext.currentTime,
        .3
      );
    }

    soundEnabled = false;

    root.querySelector('[data-action="sound"]').textContent =
      "Sound off";
  }

  function playTransitionSound() {
    if (!soundEnabled || !audioContext) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(
      440,
      audioContext.currentTime
    );
    oscillator.frequency.exponentialRampToValueAtTime(
      660,
      audioContext.currentTime + .25
    );

    gain.gain.setValueAtTime(
      .0001,
      audioContext.currentTime
    );
    gain.gain.exponentialRampToValueAtTime(
      .055,
      audioContext.currentTime + .04
    );
    gain.gain.exponentialRampToValueAtTime(
      .0001,
      audioContext.currentTime + .35
    );

    oscillator.connect(gain);
    gain.connect(masterGain);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + .4);
  }

  function setVolume(value) {
    if (!soundEnabled || !audioContext || !masterGain) return;

    masterGain.gain.setTargetAtTime(
      (Number(value) / 100) * .22,
      audioContext.currentTime,
      .15
    );
  }

  // -----------------------------------------------------
  // INTERACTIVE DEMO
  // -----------------------------------------------------

  function answerQuestion(button) {
    if (questionAnswered) return;

    questionAnswered = true;

    const correct = button.dataset.answer === "correct";

    button.classList.add(correct ? "pi-correct" : "pi-wrong");

    const feedback = root.querySelector(".pi-demo-feedback");

    if (correct) {
      feedback.textContent =
        "Correct! The Sun is at the center of our Solar System.";
    } else {
      feedback.textContent =
        "Not quite. The correct answer is B: The Sun.";
    }

    root.querySelectorAll(".pi-demo-option").forEach(option => {
      option.disabled = true;

      if (option.dataset.answer === "correct") {
        option.classList.add("pi-correct");
      }
    });
  }

  function enterPlatform() {
    closed = true;
    clearTimeout(sceneTimer);
    clearInterval(progressTimer);

    if (audioContext) {
      disableAudio();
      audioContext.close().catch(() => {});
      audioContext = null;
    }

    root.remove();

    document.dispatchEvent(
      new CustomEvent("peldra:introduction-complete")
    );
  }

  function handleAction(action, target) {
    switch (action) {
      case "sound":
        soundEnabled ? disableAudio() : enableAudio();
        break;

      case "skip":
        skipIntroduction();
        break;

      case "replay":
        startIntroduction();
        break;

      case "enter":
        enterPlatform();
        break;
    }
  }

  function initialize() {
    createMarkup();

    root.addEventListener("click", event => {
      const actionButton = event.target.closest("[data-action]");

      if (actionButton) {
        handleAction(actionButton.dataset.action, actionButton);
        return;
      }

      const answerButton = event.target.closest("[data-answer]");

      if (answerButton) {
        answerQuestion(answerButton);
      }
    });

    root.querySelector(".pi-volume").addEventListener(
      "input",
      event => setVolume(event.target.value)
    );

    root.querySelector('[data-action="sound"]').addEventListener(
      "click",
      () => {
        if (soundEnabled && audioContext && masterGain) {
          // The delegated handler already handles the toggle.
        }
      }
    );

    startIntroduction();
  }

  function destroy() {
    if (closed) return;

    clearTimeout(sceneTimer);
    clearInterval(progressTimer);

    if (audioContext) {
      audioContext.close().catch(() => {});
    }

    root?.remove();
    closed = true;
  }

  window.PELDRA_FIRST_ENCOUNTER = {
    version: "1.0.0",
    start: startIntroduction,
    skip: skipIntroduction,
    destroy,
    getStatus: () => ({
      mode: currentMode,
      scene: sceneIndex + 1,
      totalScenes: scenes.length,
      soundEnabled
    })
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, {
      once: true
    });
  } else {
    initialize();
  }
})();
