/* =========================================
   PELDRA SYSTEM 002 — DOCUMENTS
   Local-first document workspace and quiz builder.
========================================= */
(function () {
  "use strict";

  var folders = [];
  var activeFilter = "all";
  var activeFolderId = null;
  var activeDocumentId = null;
  var saveTimer = null;
  var quizDraftDocumentId = null;
  var playerQuiz = null;
  var playerIndex = 0;
  var playerScore = 0;
  var playerAnswered = false;

  function el(id) { return document.getElementById(id); }
  function userKey() {
    var email = (appData.user && appData.user.email) ? appData.user.email.toLowerCase() : "guest";
    return "peldra_documents_v1_" + email.replace(/[^a-z0-9_-]/g, "_");
  }
  function now() { return new Date().toISOString(); }
  function safeText(value) { return String(value == null ? "" : value); }
  function plainText(html) {
    var node = document.createElement("div");
    node.innerHTML = safeText(html);
    return (node.textContent || node.innerText || "").replace(/\s+/g, " ").trim();
  }
  function sanitizeHTML(html) {
    var parser = new DOMParser();
    var doc = parser.parseFromString("<div>" + safeText(html) + "</div>", "text/html");
    var allowed = {P:1,DIV:1,BR:1,STRONG:1,B:1,EM:1,I:1,U:1,S:1,UL:1,OL:1,LI:1,H1:1,H2:1,H3:1,BLOCKQUOTE:1,PRE:1,CODE:1,A:1,TABLE:1,THEAD:1,TBODY:1,TR:1,TH:1,TD:1,FONT:1,SPAN:1};
    function clean(parent) {
      Array.from(parent.children).forEach(function (child) {
        if (!allowed[child.tagName]) {
          var fragment = doc.createDocumentFragment();
          while (child.firstChild) fragment.appendChild(child.firstChild);
          child.replaceWith(fragment);
          return;
        }
        Array.from(child.attributes).forEach(function (attr) {
          var keep = false;
          if (child.tagName === "A" && attr.name === "href" && /^https?:\/\//i.test(attr.value)) keep = true;
          if (child.tagName === "FONT" && attr.name === "size" && /^[1-7]$/.test(attr.value)) keep = true;
          if (child.tagName === "FONT" && attr.name === "color" && /^#[0-9a-f]{3,8}$/i.test(attr.value)) keep = true;
          if (attr.name === "style") {
            var safe = [];
            var color = child.style.color;
            var background = child.style.backgroundColor;
            var fontSize = child.style.fontSize;
            var align = child.style.textAlign;
            if (color && (/^#[0-9a-f]{3,8}$/i.test(color) || /^rgb\([\d\s,%.]+\)$/i.test(color))) safe.push("color:" + color);
            if (background && (/^#[0-9a-f]{3,8}$/i.test(background) || /^rgb\([\d\s,%.]+\)$/i.test(background))) safe.push("background-color:" + background);
            if (fontSize && /^(?:\d+(?:\.\d+)?)(?:px|pt|em|rem|%)$/.test(fontSize)) safe.push("font-size:" + fontSize);
            if (["left","right","center","justify"].includes(align)) safe.push("text-align:" + align);
            if (safe.length) { child.setAttribute("style",safe.join(";")); keep = true; }
          }
          if (!keep) child.removeAttribute(attr.name);
        });
        clean(child);
      });
    }
    clean(doc.body);
    return doc.body.innerHTML;
  }
  // Demo mode: keep changes in memory only. Nothing is written to browser storage.
  function persist() {
    setSaveStatus("Demo mode · changes are temporary");
  }
  function setSaveStatus(message) {
    var node = el("documentSaveStatus");
    if (node) node.textContent = message;
  }
  function folderName(id) {
    var folder = folders.find(function (item) { return item.id === id; });
    return folder ? folder.name : "My documents";
  }
  function descendantsOf(folderId) {
    var ids = [folderId];
    folders.forEach(function (folder) {
      if (folder.parentId === folderId) ids = ids.concat(descendantsOf(folder.id));
    });
    return ids;
  }
  function loadDocumentsForUser() {
    // Start each visit with a clean demo workspace. Ignore and clear legacy local saves.
    try {
      var legacyEmail = (appData.user && appData.user.email) ? appData.user.email.toLowerCase() : "guest";
      var legacyKey = "peldra_documents_v1_" + legacyEmail.replace(/[^a-z0-9_-]/g, "_");
      localStorage.removeItem(legacyKey);
    } catch (error) {}
    appData.documents = [];
    folders = [];
    appData.documentQuizzes = [];
    appData.documents.forEach(function (doc) {
      if (typeof doc.content !== "string") doc.content = "";
      if (!Array.isArray(doc.history)) doc.history = [];
      if (typeof doc.folderId === "undefined") doc.folderId = null;
      if (typeof doc.starred !== "boolean") doc.starred = false;
    });
    renderDocuments();
    renderDocumentQuizLibrary();
  }
  function folderOptions(selectedId) {
    var result = '<option value="">My documents</option>';
    function addChildren(parentId, depth) {
      folders.filter(function (folder) { return folder.parentId === parentId; })
        .sort(function (a,b) { return a.name.localeCompare(b.name); })
        .forEach(function (folder) {
          result += '<option value="' + escapeHTML(folder.id) + '"' + (folder.id === selectedId ? " selected" : "") + '>' +
            new Array(depth + 1).join("　") + escapeHTML(folder.name) + '</option>';
          addChildren(folder.id, depth + 1);
        });
    }
    addChildren(null, 0);
    return result;
  }
  function renderFolderTree() {
    var container = el("documentFolderTree");
    if (!container) return;
    if (!folders.length) {
      container.innerHTML = '<p class="docs-folder-empty">Create folders to arrange your notes by subject, class, or project.</p>';
      return;
    }
    var html = "";
    function draw(parentId, depth) {
      folders.filter(function (folder) { return folder.parentId === parentId; })
        .sort(function (a,b) { return a.name.localeCompare(b.name); })
        .forEach(function (folder) {
          var count = appData.documents.filter(function (doc) { return doc.folderId === folder.id; }).length;
          html += '<div class="docs-folder-row" style="padding-left:' + (depth * 12) + 'px">' +
            '<button class="docs-folder-open' + (activeFolderId === folder.id && activeFilter === "folder" ? " active" : "") +
            '" data-open-folder="' + escapeHTML(folder.id) + '">▰ ' + escapeHTML(folder.name) + '</button>' +
            '<span class="docs-folder-count">' + count + '</span></div>';
          draw(folder.id, depth + 1);
        });
    }
    draw(null, 0);
    container.innerHTML = html;
    container.querySelectorAll("[data-open-folder]").forEach(function (button) {
      button.addEventListener("click", function () {
        activeFilter = "folder";
        activeFolderId = button.dataset.openFolder;
        renderDocuments();
      });
    });
  }
  function currentDocuments(searchTerm) {
    var search = safeText(searchTerm).toLowerCase();
    var docs = (appData.documents || []).filter(function (doc) {
      var matches = !search || (doc.title + " " + plainText(doc.content)).toLowerCase().includes(search);
      if (!matches) return false;
      if (activeFilter === "starred") return !!doc.starred;
      if (activeFilter === "recent") return true;
      if (activeFilter === "folder") return descendantsOf(activeFolderId).includes(doc.folderId);
      return true;
    });
    var sort = el("documentSort") ? el("documentSort").value : "updated";
    docs.sort(function (a,b) {
      if (sort === "name") return a.title.localeCompare(b.title);
      var key = sort === "created" ? "createdAt" : "updatedAt";
      return new Date(b[key] || 0) - new Date(a[key] || 0);
    });
    if (activeFilter === "recent") docs = docs.slice(0, 12);
    return docs;
  }
  function renderDocuments(searchTerm) {
    var container = el("documentsList");
    if (!container) return;
    renderFolderTree();
    var docs = currentDocuments(searchTerm == null && el("documentSearch") ? el("documentSearch").value : searchTerm);
    var title = activeFilter === "starred" ? "Starred" :
      activeFilter === "recent" ? "Recent documents" :
      activeFilter === "folder" ? folderName(activeFolderId) : "All documents";
    if (el("documentCollectionTitle")) el("documentCollectionTitle").textContent = title;
    if (el("documentCollectionLabel")) el("documentCollectionLabel").textContent = activeFilter === "folder" ? "FOLDER" : "YOUR WORKSPACE";
    if (el("documentCount")) el("documentCount").textContent = docs.length + (docs.length === 1 ? " document" : " documents");
    if (!docs.length) {
      container.innerHTML = '<div class="docs-empty"><strong>No documents here yet.</strong><br>Create a document or move an existing one into this folder.</div>';
      return;
    }
    container.innerHTML = docs.map(function (doc) {
      var excerpt = plainText(doc.content).slice(0,150);
      return '<article class="docs-card">' +
        '<div class="docs-card-top"><span class="docs-file-icon">▤</span><button class="docs-star" data-star-document="' + escapeHTML(doc.id) + '" title="Toggle star">' + (doc.starred ? "★" : "☆") + '</button></div>' +
        '<h3>' + escapeHTML(doc.title || "Untitled document") + '</h3>' +
        '<p class="docs-card-preview">' + escapeHTML(excerpt || "No text yet. Open this document to start writing.") + '</p>' +
        '<div class="docs-card-meta"><span>' + escapeHTML(folderName(doc.folderId)) + '</span><span>' + escapeHTML(formatDate(doc.updatedAt || doc.createdAt)) + '</span></div>' +
        '<div class="docs-card-actions"><button data-open-document="' + escapeHTML(doc.id) + '">Open</button><button data-duplicate-document="' + escapeHTML(doc.id) + '">Duplicate</button><select data-move-document="' + escapeHTML(doc.id) + '" aria-label="Move document">' + folderOptions(doc.folderId) + '</select><button data-delete-document="' + escapeHTML(doc.id) + '">Delete</button></div>' +
        '</article>';
    }).join("");
    container.querySelectorAll("[data-open-document]").forEach(function (button) {
      button.addEventListener("click", function () { openDocumentEditor(button.dataset.openDocument); });
    });
    container.querySelectorAll("[data-star-document]").forEach(function (button) {
      button.addEventListener("click", function () {
        var doc = appData.documents.find(function (item) { return item.id === button.dataset.starDocument; });
        if (doc) { doc.starred = !doc.starred; persist(); renderDocuments(); }
      });
    });
    container.querySelectorAll("[data-duplicate-document]").forEach(function (button) {
      button.addEventListener("click", function () {
        var source = appData.documents.find(function (item) { return item.id === button.dataset.duplicateDocument; });
        if (!source) return;
        var copy = JSON.parse(JSON.stringify(source));
        copy.id = createId(); copy.title = source.title + " (copy)";
        copy.createdAt = now(); copy.updatedAt = now(); copy.history = [];
        appData.documents.unshift(copy); persist(); renderDocuments(); updateStatistics();
      });
    });
    container.querySelectorAll("[data-move-document]").forEach(function (select) {
      select.addEventListener("change", function () {
        var doc = appData.documents.find(function (item) { return item.id === select.dataset.moveDocument; });
        if (doc) { doc.folderId = select.value || null; doc.updatedAt = now(); persist(); renderDocuments(); }
      });
    });
    container.querySelectorAll("[data-delete-document]").forEach(function (button) {
      button.addEventListener("click", function () {
        var doc = appData.documents.find(function (item) { return item.id === button.dataset.deleteDocument; });
        if (!doc || !confirm('Move "' + doc.title + '" to deleted items?')) return;
        appData.documents = appData.documents.filter(function (item) { return item.id !== doc.id; });
        persist(); renderDocuments(); updateStatistics();
      });
    });
  }
  function openDocumentEditor(id) {
    var doc = id ? appData.documents.find(function (item) { return item.id === id; }) : null;
    activeDocumentId = doc ? doc.id : null;
    if (!doc) {
      doc = { id:createId(), title:"Untitled document", content:"<p><br></p>", folderId:activeFilter === "folder" ? activeFolderId : null, starred:false, createdAt:now(), updatedAt:now(), history:[] };
      appData.documents.unshift(doc);
      activeDocumentId = doc.id;
      persist();
    }
    el("documentsWorkspace").classList.add("hidden");
    el("documentEditor").classList.remove("hidden");
    el("documentTitle").value = doc.title;
    el("documentContent").innerHTML = sanitizeHTML(doc.content);
    el("documentFolderSelect").innerHTML = folderOptions(doc.folderId);
    el("starDocument").textContent = doc.starred ? "★" : "☆";
    updateWordCount();
    setSaveStatus("Demo mode · changes are temporary");
    el("documentTitle").focus();
  }
  function activeDoc() {
    return appData.documents.find(function (doc) { return doc.id === activeDocumentId; });
  }
  function updateWordCount() {
    var text = plainText(el("documentContent").innerHTML);
    var words = text ? text.split(/\s+/).filter(Boolean).length : 0;
    el("documentWordCount").textContent = words + (words === 1 ? " word" : " words");
  }
  function snapshotIfChanged(doc, nextTitle, nextContent, nextFolder) {
    if (doc.title !== nextTitle || doc.content !== nextContent || doc.folderId !== nextFolder) {
      if (doc.content || doc.title !== "Untitled document") {
        doc.history = doc.history || [];
        doc.history.unshift({ title:doc.title, content:doc.content, savedAt:doc.updatedAt || now() });
        doc.history = doc.history.slice(0,20);
      }
    }
  }
  function saveActiveDocument() {
    var doc = activeDoc();
    if (!doc) return;
    var title = el("documentTitle").value.trim() || "Untitled document";
    var content = sanitizeHTML(el("documentContent").innerHTML);
    var folderId = el("documentFolderSelect").value || null;
    snapshotIfChanged(doc,title,content,folderId);
    doc.title = title; doc.content = content; doc.folderId = folderId; doc.updatedAt = now();
    persist();
    updateWordCount();
    renderDocuments();
  }
  function scheduleSave() {
    setSaveStatus("Saving…");
    updateWordCount();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveActiveDocument,850);
  }
  function closeDocumentEditor() {
    saveActiveDocument();
    el("documentEditor").classList.add("hidden");
    el("documentsWorkspace").classList.remove("hidden");
    activeDocumentId = null;
    renderDocuments();
  }
  function createFolder() {
    var name = prompt("Name your folder:");
    if (!name || !name.trim()) return;
    var clean = name.trim().slice(0,80);
    var parentId = activeFilter === "folder" ? activeFolderId : null;
    if (folders.some(function (folder) { return folder.parentId === parentId && folder.name.toLowerCase() === clean.toLowerCase(); })) {
      alert("A folder with that name already exists here.");
      return;
    }
    folders.push({ id:createId(), name:clean, parentId:parentId, createdAt:now() });
    persist(); renderDocuments();
  }
  function runCommand(command, value) {
    el("documentContent").focus();
    document.execCommand(command,false,value || null);
    scheduleSave();
  }
  function insertLink() {
    var url = prompt("Enter a web link (https://…):");
    if (!url) return;
    if (!/^https?:\/\//i.test(url)) { alert("Please enter a link beginning with http:// or https://."); return; }
    runCommand("createLink",url);
  }
  function insertTable() {
    var rows = Math.max(1,Math.min(8,Number(prompt("Number of rows (1–8):","3")) || 3));
    var cols = Math.max(1,Math.min(6,Number(prompt("Number of columns (1–6):","3")) || 3));
    var table = "<table><tbody>";
    for (var r=0;r<rows;r++) {
      table += "<tr>";
      for (var c=0;c<cols;c++) table += (r===0 ? "<th>Heading</th>" : "<td>Cell</td>");
      table += "</tr>";
    }
    table += "</tbody></table><p><br></p>";
    runCommand("insertHTML",table);
  }
  function exportText() {
    saveActiveDocument();
    var doc = activeDoc();
    if (!doc) return;
    var blob = new Blob([doc.title + "\n\n" + plainText(doc.content)],{type:"text/plain;charset=utf-8"});
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url; link.download = (doc.title || "document").replace(/[\\/:*?"<>|]+/g,"-") + ".txt";
    link.click(); URL.revokeObjectURL(url);
  }
  function printActiveDocument() {
    saveActiveDocument();
    var doc = activeDoc();
    if (!doc) return;
    var win = window.open("","_blank");
    if (!win) { alert("Please allow pop-ups to print this document."); return; }
    win.document.write("<!doctype html><html><head><title>" + escapeHTML(doc.title) + "</title><style>body{font:14px/1.7 Arial,sans-serif;max-width:800px;margin:50px auto;color:#222}table{border-collapse:collapse;width:100%}td,th{border:1px solid #aaa;padding:8px;text-align:left}</style></head><body><h1>" + escapeHTML(doc.title) + "</h1>" + sanitizeHTML(doc.content) + "</body></html>");
    win.document.close(); win.focus(); win.print();
  }
  function beginQuizFromDocument() {
    saveActiveDocument();
    var doc = activeDoc();
    if (!doc) return;
    quizDraftDocumentId = doc.id;
    el("documentQuizSourceTitle").textContent = doc.title;
    el("documentQuizSourceExcerpt").textContent = plainText(doc.content).slice(0,700) || "This document is currently empty.";
    el("documentQuizName").value = doc.title + " — Quiz";
    el("documentQuizMessage").textContent = "";
    el("documentQuizQuestions").innerHTML = "";
    addQuizQuestion();
    el("documentQuizModal").classList.remove("hidden");
  }
  function addQuizQuestion() {
    var index = el("documentQuizQuestions").children.length + 1;
    var card = document.createElement("div");
    card.className = "docs-question-card";
    card.innerHTML = '<div class="docs-question-card-top"><strong>Question ' + index + '</strong><button type="button" class="small-button" data-remove-question>Remove</button></div>' +
      '<select data-question-type><option value="multiple">Multiple choice</option><option value="truefalse">True or false</option><option value="short">Identification</option></select>' +
      '<input data-question-prompt placeholder="Write your question here">' +
      '<div data-question-answer-fields>' +
      '<input data-choice="0" placeholder="Choice A"><input data-choice="1" placeholder="Choice B"><input data-choice="2" placeholder="Choice C"><input data-choice="3" placeholder="Choice D">' +
      '<div class="docs-question-options"><label><input type="radio" name="correct-' + createId() + '" value="0" checked> A is correct</label><label><input type="radio" name="correct-' + createId() + '" value="1"> B is correct</label><label><input type="radio" name="correct-' + createId() + '" value="2"> C is correct</label><label><input type="radio" name="correct-' + createId() + '" value="3"> D is correct</label></div></div>';
    card.querySelector("[data-remove-question]").addEventListener("click",function(){ card.remove(); renumberQuestions(); });
    card.querySelector("[data-question-type]").addEventListener("change",function(){ updateQuestionFields(card); });
    el("documentQuizQuestions").appendChild(card);
    updateQuestionFields(card);
  }
  function updateQuestionFields(card) {
    var type = card.querySelector("[data-question-type]").value;
    var area = card.querySelector("[data-question-answer-fields]");
    if (type === "truefalse") {
      var truthGroup = "truth-" + createId();
      area.innerHTML = '<div class="docs-question-options"><label><input type="radio" name="' + truthGroup + '" value="true" checked> True</label><label><input type="radio" name="' + truthGroup + '" value="false"> False</label></div>';
    } else if (type === "short") {
      area.innerHTML = '<input data-short-answer placeholder="Expected answer">';
    } else {
      var group = "correct-" + createId();
      area.innerHTML = '<div class="docs-question-options"><label><input data-choice="0" placeholder="Choice A"></label><label><input data-choice="1" placeholder="Choice B"></label><label><input data-choice="2" placeholder="Choice C"></label><label><input data-choice="3" placeholder="Choice D"></label></div><div class="docs-question-options">' +
        [0,1,2,3].map(function(i){return '<label><input type="radio" name="' + group + '" value="' + i + '"' + (i===0?" checked":"") + '> ' + String.fromCharCode(65+i) + ' is correct</label>';}).join("") + '</div>';
    }
  }
  function renumberQuestions() {
    Array.from(el("documentQuizQuestions").children).forEach(function(card,index){
      card.querySelector(".docs-question-card-top strong").textContent = "Question " + (index+1);
    });
  }
  function saveQuizDraft() {
    var title = el("documentQuizName").value.trim();
    var cards = Array.from(el("documentQuizQuestions").children);
    if (!title) { el("documentQuizMessage").textContent = "Please enter a quiz title."; return; }
    if (!cards.length) { el("documentQuizMessage").textContent = "Add at least one question."; return; }
    var questions = [];
    for (var i=0;i<cards.length;i++) {
      var card = cards[i], type = card.querySelector("[data-question-type]").value;
      var promptText = card.querySelector("[data-question-prompt]").value.trim();
      if (!promptText) { el("documentQuizMessage").textContent = "Question " + (i+1) + " needs a question prompt."; return; }
      var q = {id:createId(),type:type,question:promptText};
      if (type === "multiple") {
        q.choices = Array.from(card.querySelectorAll("[data-choice]")).map(function(input){return input.value.trim();});
        var selected = card.querySelector('input[type="radio"]:checked');
        if (q.choices.some(function(choice){return !choice;})) { el("documentQuizMessage").textContent = "Fill in all four choices for question " + (i+1) + "."; return; }
        q.answer = selected ? Number(selected.value) : 0;
      } else if (type === "truefalse") {
        var truth = card.querySelector('input[type="radio"]:checked');
        q.answer = truth ? truth.value : "true";
      } else {
        q.answer = (card.querySelector("[data-short-answer]") || {}).value || "";
        q.answer = q.answer.trim();
        if (!q.answer) { el("documentQuizMessage").textContent = "Add the expected answer for question " + (i+1) + "."; return; }
      }
      questions.push(q);
    }
    var source = appData.documents.find(function(doc){return doc.id===quizDraftDocumentId;});
    appData.documentQuizzes = appData.documentQuizzes || [];
    appData.documentQuizzes.unshift({id:createId(),title:title,sourceDocumentId:quizDraftDocumentId,sourceTitle:source ? source.title : "",questions:questions,createdAt:now(),updatedAt:now()});
    persist();
    el("documentQuizModal").classList.add("hidden");
    renderDocumentQuizLibrary();
    showPage("quizzes");
    recordActivity("Created quiz draft from document: " + title);
  }
  function renderDocumentQuizLibrary() {
    var host = el("documentQuizLibrary");
    if (!host) return;
    var quizzes = appData.documentQuizzes || [];
    host.innerHTML = quizzes.length ? '<div class="docs-quiz-library-list">' + quizzes.map(function(quiz){
      return '<article class="docs-saved-quiz"><strong>' + escapeHTML(quiz.title) + '</strong><p>From: ' + escapeHTML(quiz.sourceTitle || "Document") + ' · ' + quiz.questions.length + ' questions</p><button class="small-button" data-play-document-quiz="' + escapeHTML(quiz.id) + '">Start quiz</button><button class="small-button" data-delete-document-quiz="' + escapeHTML(quiz.id) + '">Delete</button></article>';
    }).join("") + '</div>' : '<p class="empty-state">Quizzes you create from documents will appear here.</p>';
    host.querySelectorAll("[data-play-document-quiz]").forEach(function(button){
      button.addEventListener("click",function(){ startDocumentQuiz(button.dataset.playDocumentQuiz); });
    });
    host.querySelectorAll("[data-delete-document-quiz]").forEach(function(button){
      button.addEventListener("click",function(){
        if (!confirm("Delete this quiz draft?")) return;
        appData.documentQuizzes = appData.documentQuizzes.filter(function(q){return q.id!==button.dataset.deleteDocumentQuiz;});
        persist(); renderDocumentQuizLibrary();
      });
    });
  }
  function startDocumentQuiz(id) {
    playerQuiz = (appData.documentQuizzes || []).find(function(q){return q.id===id;});
    if (!playerQuiz) return;
    playerIndex = 0; playerScore = 0; playerAnswered = false;
    el("documentQuizPlayerTitle").textContent = playerQuiz.title;
    el("documentQuizPlayer").classList.remove("hidden");
    renderPlayerQuestion();
  }
  function renderPlayerQuestion() {
    var body = el("documentQuizPlayerBody");
    playerAnswered = false;
    if (playerIndex >= playerQuiz.questions.length) {
      var percent = Math.round(playerScore / playerQuiz.questions.length * 100);
      body.innerHTML = '<div class="docs-player-question"><h3>Quiz complete</h3><p>You scored ' + playerScore + ' out of ' + playerQuiz.questions.length + ' (' + percent + '%).</p><button class="primary-button" id="finishDocumentQuiz">Done</button></div>';
      el("finishDocumentQuiz").addEventListener("click",function(){
        appData.quizAttempts.unshift({id:createId(),score:playerScore,total:playerQuiz.questions.length,percentage:percent,date:now(),source:"document"});
        persist(); updateStatistics(); renderProgress(); el("documentQuizPlayer").classList.add("hidden");
        recordActivity("Completed document quiz: " + playerQuiz.title + " (" + percent + "%).");
      });
      return;
    }
    var q = playerQuiz.questions[playerIndex];
    var controls = "";
    if (q.type === "multiple") {
      controls = q.choices.map(function(choice,index){return '<button class="docs-player-option" data-player-answer="' + index + '">' + String.fromCharCode(65+index) + ". " + escapeHTML(choice) + '</button>';}).join("");
    } else if (q.type === "truefalse") {
      controls = '<button class="docs-player-option" data-player-answer="true">True</button><button class="docs-player-option" data-player-answer="false">False</button>';
    } else {
      controls = '<input id="documentShortAnswer" class="search-input" placeholder="Type your answer"><button class="primary-button" id="submitShortAnswer">Submit answer</button>';
    }
    body.innerHTML = '<p class="docs-player-progress">Question ' + (playerIndex+1) + ' of ' + playerQuiz.questions.length + '</p><div class="docs-player-question"><h3>' + escapeHTML(q.question) + '</h3><div>' + controls + '</div><p id="documentPlayerFeedback" class="docs-player-feedback"></p><button id="documentPlayerNext" class="primary-button hidden">Next question</button></div>';
    body.querySelectorAll("[data-player-answer]").forEach(function(button){
      button.addEventListener("click",function(){ submitPlayerAnswer(button.dataset.playerAnswer); });
    });
    var shortButton = el("submitShortAnswer");
    if (shortButton) shortButton.addEventListener("click",function(){ submitPlayerAnswer(el("documentShortAnswer").value.trim()); });
    el("documentPlayerNext").addEventListener("click",function(){playerIndex++;renderPlayerQuestion();});
  }
  function submitPlayerAnswer(value) {
    if (playerAnswered) return;
    playerAnswered = true;
    var q = playerQuiz.questions[playerIndex];
    var correct = q.type === "multiple" ? Number(value) === q.answer :
      q.type === "truefalse" ? String(value) === String(q.answer) :
      safeText(value).trim().toLowerCase() === safeText(q.answer).trim().toLowerCase();
    if (correct) playerScore++;
    el("documentPlayerFeedback").textContent = correct ? "Correct." : "Answer: " + (q.type === "multiple" ? q.choices[q.answer] : q.answer);
    el("documentPlayerNext").classList.remove("hidden");
    el("documentPlayerNext").textContent = playerIndex === playerQuiz.questions.length-1 ? "See results" : "Next question";
    el("documentQuizPlayerBody").querySelectorAll("[data-player-answer]").forEach(function(button){button.disabled=true;});
    var short = el("submitShortAnswer"); if (short) short.disabled = true;
  }

  el("newDocument").addEventListener("click",function(){openDocumentEditor(null);});
  el("backToDocuments").addEventListener("click",closeDocumentEditor);
  el("saveDocument").addEventListener("click",saveActiveDocument);
  el("documentTitle").addEventListener("input",scheduleSave);
  el("documentContent").addEventListener("input",scheduleSave);
  el("documentFolderSelect").addEventListener("change",scheduleSave);
  el("documentContent").addEventListener("blur",function(){ if(activeDocumentId) saveActiveDocument(); });
  el("newFolder").addEventListener("click",createFolder);
  el("documentSearch").addEventListener("input",function(){renderDocuments(this.value);});
  el("documentSort").addEventListener("change",function(){renderDocuments();});
  document.querySelectorAll("[data-doc-filter]").forEach(function(button){
    button.addEventListener("click",function(){
      activeFilter=button.dataset.docFilter; activeFolderId=null;
      document.querySelectorAll("[data-doc-filter]").forEach(function(item){item.classList.toggle("active",item===button);});
      renderDocuments();
    });
  });
  document.querySelectorAll("[data-doc-command]").forEach(function(button){
    button.addEventListener("click",function(){runCommand(button.dataset.docCommand);});
  });
  el("documentBlockStyle").addEventListener("change",function(){runCommand("formatBlock",this.value);});
  el("documentFontSize").addEventListener("change",function(){runCommand("fontSize",this.value);});
  el("documentTextColor").addEventListener("input",function(){runCommand("foreColor",this.value);});
  el("documentHighlightColor").addEventListener("input",function(){runCommand("hiliteColor",this.value);});
  el("insertDocumentLink").addEventListener("click",insertLink);
  el("insertDocumentTable").addEventListener("click",insertTable);
  el("starDocument").addEventListener("click",function(){
    var doc=activeDoc(); if(!doc)return; doc.starred=!doc.starred; this.textContent=doc.starred?"★":"☆"; persist();
  });
  el("printDocument").addEventListener("click",printActiveDocument);
  el("downloadDocument").addEventListener("click",exportText);
  el("documentQuizButton").addEventListener("click",beginQuizFromDocument);
  el("closeDocumentQuiz").addEventListener("click",function(){el("documentQuizModal").classList.add("hidden");});
  el("cancelDocumentQuiz").addEventListener("click",function(){el("documentQuizModal").classList.add("hidden");});
  el("addDocumentQuestion").addEventListener("click",addQuizQuestion);
  el("saveDocumentQuiz").addEventListener("click",saveQuizDraft);
  el("closeDocumentQuizPlayer").addEventListener("click",function(){el("documentQuizPlayer").classList.add("hidden");});
  el("documentContent").addEventListener("keydown",function(event){
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="s"){event.preventDefault();saveActiveDocument();}
  });
  window.addEventListener("beforeunload",function(){if(activeDocumentId)saveActiveDocument();});

  // Google Drive actions remain gated until a real OAuth client is configured.
  function explainGoogleSetup() {
    alert("Google Docs integration is not connected yet. PELDRA needs its Google Cloud OAuth client ID, Google Docs API, Drive API, and Picker configuration before it can create or import real Drive documents. No document has been created or imported.");
  }
  var connectDriveButton = el("connectGoogleDrive");
  if (connectDriveButton) connectDriveButton.addEventListener("click", explainGoogleSetup);
  var newGoogleButton = el("newGoogleDocument");
  if (newGoogleButton) newGoogleButton.addEventListener("click", explainGoogleSetup);
  var importGoogleButton = el("importGoogleDocuments");
  if (importGoogleButton) importGoogleButton.addEventListener("click", explainGoogleSetup);
  var topQuizButton = el("documentTurnQuizTop");
  if (topQuizButton) topQuizButton.addEventListener("click", function () {
    var first = (appData.documents || []).find(function (doc) { return doc && doc.id; });
    if (!first) { alert("There are no local drafts yet. Create or import a document first."); return; }
    openDocumentEditor(first.id);
    beginQuizFromDocument();
  });

  window.loadDocumentsForUser=loadDocumentsForUser;
  window.renderDocuments=renderDocuments;
  window.renderDocumentQuizLibrary=renderDocumentQuizLibrary;
})();
