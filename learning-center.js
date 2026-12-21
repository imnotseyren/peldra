
  /* =======================================================
     4. CATALOGUE OVERVIEW
  ======================================================= */

  function renderSubjects() {
    const container = $("#learning-subjects");
    if (!container) return;

    container.innerHTML = catalogue.map(subject => `
      <button type="button"
        class="subject-card learning-card"
        data-subject="${escapeHTML(subject.id)}">

        <span class="subject-icon">${escapeHTML(subject.icon)}</span>

        <div class="learning-info">
          <h3>${escapeHTML(subject.name)}</h3>
          <p>${escapeHTML(subject.description)}</p>
        </div>

        <div class="learning-results">
          <span>${subject.cores.length} core areas</span>
          <span>${countSubjectLessons(subject)} lessons</span>
        </div>
      </button>
    `).join("");

    $$("[data-subject]", container).forEach(button => {
      button.addEventListener("click", () => {
        openSubject(button.dataset.subject);
      });
    });

    updateStatistics();
  }

  function updateStatistics() {
    const values = {
      "learning-subject-count": catalogue.length,
      "learning-core-count": getCoreCount(),
      "learning-topic-count": getTopicCount(),
      "learning-lesson-count": getLessonCount(),
      "learning-completed-count": completedLessons.size
    };

    Object.entries(values).forEach(([id, value]) => {
      const element = $("#" + id);
      if (element) element.textContent = value;
    });
  }

  /* =======================================================
     5. BROWSING SUBJECTS AND TOPICS
  ======================================================= */

  function openSubject(subjectId) {
    const subject = catalogue.find(item => item.id === subjectId);
    if (!subject) return;

    currentSubject = subject;
    currentCore = null;
    currentTopic = null;
    currentLesson = null;

    const container = $("#learning-topics");
    if (!container) return;

    container.innerHTML = `
      <div class="learning-section-title">
        <h2>${escapeHTML(subject.name)}</h2>
        <p>${escapeHTML(subject.description)}</p>
      </div>

      <div class="discipline-list">
        ${subject.cores.map(core => `
          <button class="subject-card" data-core="${escapeHTML(core.id)}">
            <div class="learning-info">
              <h3>${escapeHTML(core.name)}</h3>
              <p>${core.topics.length} topics</p>
            </div>
          </button>
        `).join("")}
      </div>
    `;

    $$("[data-core]", container).forEach(button => {
      button.addEventListener("click", () => openCore(button.dataset.core));
    });

    showBrowseLevel("topics");
    updateBreadcrumb();
  }

  function openCore(coreId) {
    if (!currentSubject) return;

    const core = currentSubject.cores.find(item => item.id === coreId);
    if (!core) return;

    currentCore = core;
    currentTopic = null;
    currentLesson = null;

    const container = $("#learning-topics");
    if (!container) return;

    container.innerHTML = `
      <div class="learning-section-title">
        <h2>${escapeHTML(core.name)}</h2>
        <p>Choose a topic to explore.</p>
      </div>

      <div class="topic-list">
        ${core.topics.map(topic => `
          <button class="subject-card" data-topic="${escapeHTML(topic.id)}">
            <div class="learning-info">
              <h3>${escapeHTML(topic.name)}</h3>
              <p>${escapeHTML(topic.description)}</p>
              <span>${topic.lessons.length} individual lessons</span>
            </div>
          </button>
        `).join("")}
      </div>
    `;

    $$("[data-topic]", container).forEach(button => {
      button.addEventListener("click", () => openTopic(button.dataset.topic));
    });

    showBrowseLevel("topics");
    updateBreadcrumb();
  }

  function openTopic(topicId) {
    if (!currentCore) return;

    const topic = currentCore.topics.find(item => item.id === topicId);
    if (!topic) return;

    currentTopic = topic;
    currentLesson = null;

    const container = $("#learning-topics");
    if (!container) return;

    container.innerHTML = `
      <div class="learning-section-title">
        <h2>${escapeHTML(topic.name)}</h2>
        <p>${escapeHTML(topic.description)}</p>
        <p>${topic.lessons.length} individual lessons in this topic.</p>
      </div>

      <div class="lesson-list">
        ${topic.lessons.map((lesson, index) => `
          <button class="material-card" data-lesson-index="${index}">
            <div class="material-top">
              <div class="material-icon">${index + 1}</div>
              <div>
                <h3>${escapeHTML(lesson.title)}</h3>
                <span class="material-type">
                  ${completedLessons.has(lesson.title) ? "Completed" : "Not completed"}
                </span>
              </div>
            </div>
          </button>
        `).join("")}
      </div>
    `;

    $$("[data-lesson-index]", container).forEach(button => {
      button.addEventListener("click", () => {
        openLesson(Number(button.dataset.lessonIndex));
      });
    });

    showBrowseLevel("topics");
    updateBreadcrumb();
  }

  function showBrowseLevel(level) {
    const sections = {
      home: $("#learning-home"),
      topics: $("#learning-topics"),
      results: $("#learning-results"),
      lesson: $("#learning-lesson-content")
    };

    Object.entries(sections).forEach(([key, element]) => {
      if (element) element.hidden = key !== level;
    });

    const empty = $("#learning-empty");
    if (empty) empty.hidden = true;
  }

  /* =======================================================
     6. LESSON VIEW
  ======================================================= */

  function openLesson(index) {
    if (!currentTopic) return;

    const lesson = currentTopic.lessons[index];
    if (!lesson) return;

    currentLesson = lesson;
    currentQuestionIndex = 0;
    selectedAnswer = null;

    const container = $("#learning-lesson-content");
    if (!container) return;

    const isComplete = completedLessons.has(lesson.title);

    container.innerHTML = `
      <button class="back-link" id="lesson-back-button">
        ← Back to lessons
      </button>

      <div class="detail-title">
        <span>${escapeHTML(currentSubject.name)} / ${escapeHTML(currentCore.name)}</span>
        <h2>${escapeHTML(lesson.title)}</h2>
        <p>${escapeHTML(currentTopic.description)}</p>
      </div>

      <section class="lesson-content">
        <h3>Learning Objectives</h3>
        <ul>
          ${lesson.objectives.map(item => `<li>${escapeHTML(item)}</li>`).join("")}
        </ul>
      </section>

      <section class="lesson-content">
        <h3>Introduction</h3>
        <p>${escapeHTML(lesson.introduction)}</p>
      </section>

      <section class="lesson-content">
        <h3>Lesson Explanation</h3>
        <p>${escapeHTML(lesson.explanation)}</p>
      </section>

      <section class="lesson-content">
        <h3>Examples and Worked Solutions</h3>
        ${lesson.examples.map(example => `
          <div class="lesson-example">
            <strong>Problem</strong>
            <p>${escapeHTML(example.problem)}</p>
            <strong>Solution</strong>
            <p>${escapeHTML(example.solution)}</p>
            <strong>Answer</strong>
            <p>${escapeHTML(example.answer)}</p>
          </div>
        `).join("")}
      </section>

      <section class="lesson-content">
        <h3>Key Terms</h3>
        <div class="discipline-list">
          ${lesson.terms.map(term => `
            <div class="material-card">
              <strong>${escapeHTML(term[0])}</strong>
              <p>${escapeHTML(term[1])}</p>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="lesson-content">
        <h3>Knowledge Check</h3>
        <div id="lesson-knowledge-check"></div>
      </section>

      <section class="lesson-content">
        <h3>References and Resources</h3>
        <ul>
          ${lesson.references.map(reference => `<li>${escapeHTML(reference)}</li>`).join("")}
        </ul>
        <p class="material-meta">
          Reference names are starting points. Specific editions and links should be verified before publication.
        </p>
      </section>

      <div class="lesson-status">
        <span>${isComplete ? "Lesson completed" : "Lesson in progress"}</span>
        <button class="primary-button" id="complete-lesson-button">
          ${isComplete ? "Completed" : "Mark as completed"}
        </button>
      </div>

      <div class="ai-panel">
        <div class="ai-header">
          <div class="ai-avatar">S</div>
          <div>
            <strong>SERYEN AI</strong>
            <span class="online-dot"></span>
          </div>
        </div>

        <p>Ask questions about this lesson or request a simpler explanation.</p>

        <div class="ai-suggestions">
          <button data-ai-question="Explain this lesson in simpler words.">Explain simply</button>
          <button data-ai-question="Give me another example.">Another example</button>
          <button data-ai-question="Help me understand the key terms.">Explain key terms</button>
        </div>

        <form id="lesson-ai-form">
          <input id="lesson-ai-input" class="ai-input"
            placeholder="Ask about this lesson...">
          <button class="primary-button" type="submit">Ask</button>
        </form>

        <p id="lesson-ai-response" class="prototype-note">
          AI connection is not active in this prototype.
        </p>
      </div>
    `;

    $("#lesson-back-button").addEventListener("click", () => {
      openTopic(currentTopic.id);
    });

    $("#complete-lesson-button").addEventListener("click", () => {
      completeLesson(lesson.title);
    });

    renderKnowledgeCheck();
    setupLessonAI();

    showBrowseLevel("lesson");
    updateBreadcrumb();
  }

  /* =======================================================
     7. KNOWLEDGE CHECK
  ======================================================= */

  function renderKnowledgeCheck() {
    if (!currentLesson) return;

    const container = $("#lesson-knowledge-check");
    if (!container) return;

    const question = currentLesson.questions[currentQuestionIndex];

    if (!question) {
      container.innerHTML = `
        <p>You have finished this lesson's knowledge check.</p>
        <button class="secondary-button" id="retry-lesson-check">Try again</button>
      `;

      $("#retry-lesson-check").addEventListener("click", () => {
        currentQuestionIndex = 0;
        renderKnowledgeCheck();
      });

      return;
    }

    selectedAnswer = null;

    container.innerHTML = `
      <p>Question ${currentQuestionIndex + 1} of ${currentLesson.questions.length}</p>
      <h4>${escapeHTML(question.question)}</h4>

      <div class="quiz-options">
        ${question.choices.map((choice, index) => `
          <label class="quiz-option">
            <input type="radio" name="lesson-answer" value="${index}">
            <span>${escapeHTML(choice)}</span>
          </label>
        `).join("")}
      </div>

      <button class="primary-button" id="check-lesson-answer">Check answer</button>
      <p id="lesson-answer-feedback"></p>
    `;

    $$("input[name='lesson-answer']", container).forEach(input => {
      input.addEventListener("change", () => {
        selectedAnswer = Number(input.value);
      });
    });

    $("#check-lesson-answer").addEventListener("click", () => {
      const button = $("#check-lesson-answer");

      if (button.dataset.answered === "true") {
        currentQuestionIndex++;
        renderKnowledgeCheck();
        return;
      }

      if (selectedAnswer === null) {
        alert("Choose an answer first.");
        return;
      }

      const correct = selectedAnswer === question.answer;
      const feedback = $("#lesson-answer-feedback");

      feedback.textContent =
        (correct ? "Correct! " : "Not quite. ") + question.explanation;

      feedback.className = correct ? "correct" : "incorrect";

      const attempt = lessonAttempts.get(currentLesson.title) || {
        correct: 0,
        total: 0
      };

      attempt.total++;
      if (correct) attempt.correct++;

      lessonAttempts.set(currentLesson.title, attempt);

      button.dataset.answered = "true";
      button.textContent =
        currentQuestionIndex + 1 < currentLesson.questions.length
          ? "Next question"
          : "Finish";
    });
  }

  /* =======================================================
     8. COMPLETION TRACKING
  ======================================================= */

  function completeLesson(title) {
    if (completedLessons.has(title)) return;

    completedLessons.add(title);

    updateStatistics();
    updateLearningProgress();

    const button = $("#complete-lesson-button");
    if (button) {
      button.textContent = "Completed";
      button.disabled = true;
    }

    const status = $(".lesson-status span");
    if (status) status.textContent = "Lesson completed";

    if (window.PELDRA?.addActivity) {
      window.PELDRA.addActivity("Completed lesson: " + title);
    }
  }

  function updateLearningProgress() {
    const progress = $("#learning-progress-summary");

    if (progress) {
      progress.textContent =
        `${completedLessons.size} of ${getLessonCount()} available lessons completed.`;
    }
  }

  /* =======================================================
     9. SEARCH
  ======================================================= */

  function searchCatalogue(query) {
    const term = query.trim().toLowerCase();
    if (!term) return [];

    return getAllLessons().filter(item => {
      const searchable = [
        item.subject.name,
        item.core.name,
        item.topic.name,
        item.title,
        item.introduction,
        item.explanation,
        item.topic.description,
        ...item.objectives,
        ...item.terms.flat()
      ].join(" ").toLowerCase();

      return searchable.includes(term);
    });
  }

  function setupSearch() {
    const input = $("#learning-search");
    if (!input) return;

    input.addEventListener("input", () => {
      const results = searchCatalogue(input.value);

      if (!input.value.trim()) {
        showBrowseLevel("home");
        return;
      }

      renderSearchResults(results);
    });

    $("#learning-search-clear")?.addEventListener("click", () => {
      input.value = "";
      showBrowseLevel("home");
      input.focus();
    });
  }

  function renderSearchResults(results) {
    const container = $("#learning-results");
    if (!container) return;

    searchResults = results;

    if (!results.length) {
      container.innerHTML = `
        <div class="learning-empty">
          <h3>No matching lessons found</h3>
          <p>Try a subject, topic, keyword, or another search term.</p>
        </div>
      `;

      showBrowseLevel("results");
      return;
    }

    container.innerHTML = `
      <div class="learning-section-title">
        <h2>Search Results</h2>
        <p>${results.length} matching lessons</p>
      </div>

      <div class="learning-grid">
        ${results.map((item, index) => `
          <button class="learning-card material-card" data-search-result="${index}">
            <span class="material-type">${escapeHTML(item.subject.name)}</span>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.topic.name)} · ${escapeHTML(item.core.name)}</p>
            <p>${escapeHTML(item.topic.description)}</p>
          </button>
        `).join("")}
      </div>
    `;

    $$("[data-search-result]", container).forEach(button => {
      button.addEventListener("click", () => {
        const item = searchResults[Number(button.dataset.searchResult)];

        currentSubject = item.subject;
        currentCore = item.core;
        currentTopic = item.topic;

        const index = item.topic.lessons.findIndex(
          lesson => lesson.title === item.title
        );

        openLesson(index);
      });
    });

    showBrowseLevel("results");
  }

  /* =======================================================
     10. BREADCRUMBS
  ======================================================= */

  function updateBreadcrumb() {
    const breadcrumb = $("#learning-breadcrumb");
    if (!breadcrumb) return;

    const parts = [
      "Learning Center",
      currentSubject?.name,
      currentCore?.name,
      currentTopic?.name,
      currentLesson?.title
    ].filter(Boolean);

    breadcrumb.textContent = parts.join(" / ");
  }

  /* =======================================================
     11. RECOMMENDATIONS
  ======================================================= */

  function renderRecommendations() {
    const container = $("#learning-recommendations");
    if (!container) return;

    const lessons = getAllLessons()
      .filter(item => !completedLessons.has(item.title))
      .slice(0, 4);

    container.innerHTML = lessons.map(item => `
      <button class="material-card" data-recommended="${escapeHTML(item.title)}">
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.subject.name)} · ${escapeHTML(item.topic.name)}</p>
      </button>
    `).join("");

    $$("[data-recommended]", container).forEach(button => {
      button.addEventListener("click", () => {
        const item = findLesson(button.dataset.recommended);
        if (!item) return;

        currentSubject = item.subject;
        currentCore = item.core;
        currentTopic = item.topic;

        const index = item.topic.lessons.findIndex(
          lesson => lesson.title === item.title
        );

        openLesson(index);
      });
    });
  }

  /* =======================================================
     12. SERYEN AI PLACEHOLDER
  ======================================================= */

  function setupLessonAI() {
    const form = $("#lesson-ai-form");

    form?.addEventListener("submit", event => {
      event.preventDefault();

      const input = $("#lesson-ai-input");
      const response = $("#lesson-ai-response");

      if (!input || !response || !input.value.trim()) return;

      response.textContent =
        "SERYEN AI is not connected yet. Your question was not sent or stored. " +
        "The lesson content remains available above.";

      input.value = "";
    });

    $$("[data-ai-question]").forEach(button => {
      button.addEventListener("click", () => {
        const input = $("#lesson-ai-input");
        if (!input) return;

        input.value = button.dataset.aiQuestion;
        input.focus();
      });
    });
  }

  /* =======================================================
     13. NAVIGATION
  ======================================================= */

  function setupLearningNavigation() {
    $("#learning-home-button")?.addEventListener("click", () => {
      currentSubject = null;
      currentCore = null;
      currentTopic = null;
      currentLesson = null;

      showBrowseLevel("home");
      updateBreadcrumb();
    });

    $("#learning-back-button")?.addEventListener("click", () => {
      if (currentLesson && currentTopic) {
        currentLesson = null;
        openTopic(currentTopic.id);
      } else if (currentTopic && currentCore) {
        currentTopic = null;
        openCore(currentCore.id);
      } else if (currentSubject) {
        currentCore = null;
        openSubject(currentSubject.id);
      } else {
        showBrowseLevel("home");
      }
    });
  }

  /* =======================================================
     14. PUBLIC API
  ======================================================= */

  window.PELDRA_LEARNING = {
    getCatalogue() {
      return catalogue;
    },

    getAllLessons,

    search: searchCatalogue,

    getProgress() {
      const total = getLessonCount();

      return {
        completed: completedLessons.size,
        total,
        percentage: total
          ? Math.round(completedLessons.size / total * 100)
          : 0
      };
    },

    getStatistics() {
      return {
        subjects: catalogue.length,
        coreSubjects: getCoreCount(),
        topics: getTopicCount(),
        lessons: getLessonCount()
      };
    },

    resetProgress() {
      completedLessons.clear();
      lessonAttempts.clear();

      updateStatistics();
      updateLearningProgress();
      renderSubjects();
      renderRecommendations();
    },

    addSubject(subject) {
      if (
        !subject ||
        !subject.id ||
        !subject.name ||
        !Array.isArray(subject.cores)
      ) {
        throw new Error("Invalid subject structure.");
      }

      if (catalogue.some(item => item.id === subject.id)) {
        throw new Error("A subject with this ID already exists.");
      }

      catalogue.push(subject);
      renderSubjects();

      return subject;
    }
  };

  /* =======================================================
     15. INITIALIZATION
  ======================================================= */

  function initialize() {
    renderSubjects();
    renderRecommendations();
    updateStatistics();
    updateLearningProgress();

    setupSearch();
    setupLearningNavigation();

    console.info("PELDRA Module 001 initialized.");
    console.info("Catalogue lessons:", getLessonCount());
    console.info("Prototype progress resets on refresh.");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

})();
