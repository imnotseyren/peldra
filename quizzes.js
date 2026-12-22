/* =========================================
   PELDRA SYSTEM 003 — QUIZ PLATFORM
   Demo-only: attempts and settings live in memory.
========================================= */
(function(){
  "use strict";
  const $ = id => document.getElementById(id);
  const modeNames = {
    standard:"Standard Quiz",flashcards:"Flashcard Mode",timed:"Timed Challenge",
    identification:"Identification Mode",matching:"Matching Mode",truefalse:"True or False",
    mixed:"Mixed Assessment",practice:"Practice Mode",exam:"Exam Simulation",
    survival:"Survival Mode",speed:"Speed Round",mastery:"Mastery Mode",
    randomized:"Randomized Quiz",review:"Review Mistakes"
  };
  const bank = [
    {id:"q-algebra",type:"single",prompt:"Which branch of mathematics uses symbols and variables to represent numbers and relationships?",choices:["Geometry","Algebra","Statistics","Trigonometry"],answer:1,explanation:"Algebra uses variables and symbols to represent unknown values and relationships."},
    {id:"q-cell",type:"single",prompt:"What is the basic structural and functional unit of life?",choices:["Atom","Cell","Tissue","Organ"],answer:1,explanation:"The cell is the smallest unit that can carry out the essential processes of life."},
    {id:"q-electron",type:"truefalse",prompt:"An electron has a negative electrical charge.",answer:true,explanation:"Electrons carry a negative charge; protons are positive and neutrons have no electrical charge."},
    {id:"q-mito",type:"identification",prompt:"What organelle is commonly known as the main site of energy release during cellular respiration?",answer:"mitochondrion",accepted:["mitochondria","mitochondrion"],explanation:"Mitochondria are the main sites of aerobic cellular respiration and ATP production in eukaryotic cells."},
    {id:"q-rocky",type:"multiple",prompt:"Select all four rocky planets in our Solar System.",choices:["Mercury","Venus","Jupiter","Earth","Mars"],answers:[0,1,3,4],explanation:"Mercury, Venus, Earth, and Mars are the four terrestrial or rocky planets."},
    {id:"q-match-math",type:"matching",prompt:"Match each mathematical term with its meaning.",pairs:[{left:"Numerator",right:"Number above the fraction bar"},{left:"Denominator",right:"Number below the fraction bar"},{left:"Product",right:"Result of multiplication"}],explanation:"The numerator is above the fraction bar, the denominator is below it, and the product is the result of multiplication."},
    {id:"q-photo",type:"identification",prompt:"What process do plants use to convert light energy into chemical energy?",answer:"photosynthesis",accepted:["photosynthesis"],explanation:"Photosynthesis uses light energy to help convert carbon dioxide and water into sugars, releasing oxygen as a by-product."},
    {id:"q-plate",type:"single",prompt:"Which type of plate boundary occurs when two tectonic plates move away from each other?",choices:["Convergent","Transform","Divergent","Collision"],answer:2,explanation:"At a divergent boundary, tectonic plates move apart and new crust can form."},
    {id:"q-water",type:"truefalse",prompt:"Pure water at standard atmospheric pressure freezes at 0°C.",answer:true,explanation:"At standard atmospheric pressure, pure water's freezing point is 0°C."},
    {id:"q-match-science",type:"matching",prompt:"Match each science term with its description.",pairs:[{left:"Atom",right:"Smallest unit of an element"},{left:"Molecule",right:"Two or more atoms chemically bonded"},{left:"Ecosystem",right:"Organisms interacting with their environment"}],explanation:"An atom is a unit of an element, a molecule contains bonded atoms, and an ecosystem includes organisms and their surroundings."},
    {id:"q-force",type:"single",prompt:"What is the SI unit of force?",choices:["Joule","Watt","Newton","Pascal"],answer:2,explanation:"Force is measured in newtons (N), named after physicist Isaac Newton."},
    {id:"q-matter",type:"multiple",prompt:"Which of these are commonly taught states of matter?",choices:["Solid","Liquid","Gas","Energy"],answers:[0,1,2],explanation:"The three commonly taught states are solid, liquid, and gas. Plasma is another state of matter."}
  ];
  const modes = Array.from(document.querySelectorAll("[data-quiz-mode]"));
  let selectedMode="standard", session=null, timerId=null, lastMistakes=[];
  let matchSelections={left:null,right:null};
  function shuffle(list){const copy=list.slice();for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;}
  function escape(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function chooseMode(mode){selectedMode=mode;modes.forEach(card=>card.classList.toggle("active",card.dataset.quizMode===mode));}
  modes.forEach(card=>card.addEventListener("click",()=>chooseMode(card.dataset.quizMode)));
  function chosenTypes(){return Array.from(document.querySelectorAll('input[name="quizType"]:checked')).map(input=>input.value);}
  function typeFor(q){return q.type==="single"?"single":q.type;}
  function filterPoolForMode(source){
    const selected=chosenTypes();
    let allowed=selected.length?selected:["single","multiple","identification","truefalse","matching"];
    if(selectedMode==="identification") allowed=["identification"];
    if(selectedMode==="matching") allowed=["matching"];
    if(selectedMode==="truefalse") allowed=["truefalse"];
    if(selectedMode==="standard" && allowed.includes("single")) allowed=["single"];
    return source.filter(q=>allowed.includes(typeFor(q)));
  }
  function poolForMode(){
    const selected=chosenTypes();
    let allowed=selected.length?selected:["single","multiple","identification","truefalse","matching"];
    if(selectedMode==="identification") allowed=["identification"];
    if(selectedMode==="matching") allowed=["matching"];
    if(selectedMode==="truefalse") allowed=["truefalse"];
    if(selectedMode==="standard") allowed=allowed.includes("single")?["single"]:allowed;
    if(selectedMode==="review") return lastMistakes.slice();
    let pool=bank.filter(q=>allowed.includes(typeFor(q)));
    if(["mixed","randomized","exam","practice","survival","speed","timed","mastery","flashcards"].includes(selectedMode)) pool=bank.filter(q=>allowed.includes(typeFor(q)));
    if(selectedMode==="standard" && allowed.length===1 && allowed[0]==="single") pool=bank.filter(q=>q.type==="single");
    return pool;
  }
  function start(poolOverride,titleOverride){
    const pool=poolOverride ? filterPoolForMode(poolOverride) : poolForMode();
    const message=$("quizSetupMessage");
    if(!pool.length){message.textContent=selectedMode==="review"?"There are no missed questions to review yet. Complete a quiz first.":"No questions match the selected question types. Choose another type.";return;}
    message.textContent="";
    const countValue=$("quizQuestionCount").value;
    let questions=pool.slice();
    if(selectedMode==="randomized"||selectedMode==="timed"||selectedMode==="speed") questions=shuffle(questions);
    const count=countValue==="all"?questions.length:Math.min(Number(countValue)||10,questions.length);
    questions=questions.slice(0,count);
    if(selectedMode==="flashcards") questions=shuffle(questions);
    session={mode:selectedMode,title:titleOverride||modeNames[selectedMode],questions,index:0,score:0,answered:0,correct:0,wrong:[],responses:[],explanations:$("quizExplanations").checked,explanationTiming:$("quizExplanationTiming").value,timeLeft:Number($("quizTimeLimit").value),lives:3,masteryRound:1,flashRevealed:false,selected:[],matching:{},startedAt:Date.now(),finished:false};
    $("quizHome").classList.add("hidden");$("quizResults").classList.add("hidden");$("quizRunner").classList.remove("hidden");
    $("quizRunnerMode").textContent=modeNames[selectedMode].toUpperCase();
    $("quizRunnerTitle").textContent=session.title;
    $("quizRunnerTimer").classList.toggle("hidden",!["timed","speed","exam"].includes(selectedMode));
    $("quizRunnerLives").classList.toggle("hidden",selectedMode!=="survival");
    $("quizSubmitAnswer").classList.toggle("hidden",selectedMode==="flashcards");
    $("quizRevealFlashcard").classList.toggle("hidden",selectedMode!=="flashcards");
    $("quizFlashcardRating").classList.add("hidden");
    $("quizNextQuestion").classList.add("hidden");
    if(["timed","speed","exam"].includes(selectedMode)) startTimer();
    renderQuestion();
  }
  function startTimer(){
    clearInterval(timerId);updateTimer();
    timerId=setInterval(()=>{if(!session||session.finished)return;session.timeLeft--;updateTimer();if(session.timeLeft<=0){clearInterval(timerId);finish();}},1000);
  }
  function updateTimer(){const t=Math.max(0,session.timeLeft);$("quizRunnerTimer").textContent="Time: "+String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0");}
  function renderQuestion(){
    if(!session||session.finished)return;
    if(session.index>=session.questions.length){if(session.mode==="mastery"&&session.wrong.length){const retry=shuffle(session.wrong.map(x=>x.question));session.wrong=[];session.questions=retry;session.index=0;session.masteryRound++;}else{finish();return;}}
    const q=session.questions[session.index];
    session.selected=[];session.matching={};matchSelections={left:null,right:null};session.flashRevealed=false;
    const total=session.questions.length;
    $("quizRunnerCounter").textContent="Question "+(session.index+1)+" of "+total;
    $("quizRunnerScore").textContent="Score: "+session.score;
    $("quizRunnerProgressBar").style.width=((session.index/total)*100)+"%";
    $("quizRunnerFeedback").className="quiz-runner-feedback hidden";$("quizRunnerFeedback").textContent="";
    $("quizNextQuestion").classList.add("hidden");$("quizSubmitAnswer").classList.toggle("hidden",session.mode==="flashcards");
    $("quizRevealFlashcard").classList.toggle("hidden",session.mode!=="flashcards");$("quizFlashcardRating").classList.add("hidden");
    $("quizRunnerBody").innerHTML=renderPrompt(q);
    if(session.mode==="flashcards") $("quizSubmitAnswer").classList.add("hidden");
  }
  function renderPrompt(q){
    let html='<div class="quiz-question-type">'+escape(q.type==="single"?"Multiple choice":q.type==="multiple"?"Select all that apply":q.type==="truefalse"?"True or false":q.type==="identification"?"Identification":"Matching")+'</div><h3 class="quiz-question-prompt">'+escape(q.prompt)+'</h3>';
    if(session.mode==="flashcards") return html+'<p class="muted">Think of your answer, then reveal the back of the card.</p><div id="quizFlashcardAnswer" class="quiz-flashcard-answer hidden"></div>';
    if(q.type==="single"||q.type==="multiple"||q.type==="truefalse"){
      const options=q.type==="truefalse"?["True","False"]:q.choices;
      const values=q.type==="truefalse"?[true,false]:options.map((_,i)=>i);
      const list=(session.mode==="randomized")?shuffle(options.map((label,i)=>({label,value:values[i]}))):options.map((label,i)=>({label,value:values[i]}));
      return html+'<div class="quiz-answer-options">'+list.map(item=>'<button type="button" class="quiz-answer-option" data-option="'+escape(item.value)+'">'+escape(item.label)+'</button>').join("")+'</div>';
    }
    if(q.type==="identification") return html+'<input id="quizTypedAnswer" class="quiz-text-answer" autocomplete="off" placeholder="Type your answer">';
    if(q.type==="matching"){
      const left=q.pairs.map((p,i)=>({label:p.left,index:i}));const right=shuffle(q.pairs.map((p,i)=>({label:p.right,index:i})));
      session.matching.right=right;
      return html+'<div class="quiz-matching-grid"><div class="quiz-match-column"><strong>TERMS</strong>'+left.map(item=>'<button class="quiz-match-item" data-match-left="'+item.index+'">'+escape(item.label)+'</button>').join("")+'</div><div class="quiz-match-column"><strong>MEANINGS</strong>'+right.map(item=>'<button class="quiz-match-item" data-match-right="'+item.index+'">'+escape(item.label)+'</button>').join("")+'</div></div><div id="quizMatchPairs" class="quiz-match-pairs"></div><p class="muted">Select one term and one meaning to create each pair.</p>';
    }
    return html;
  }
  $("quizRunnerBody").addEventListener("click",event=>{
    const option=event.target.closest("[data-option]");
    if(option){const q=session.questions[session.index];if(session.locked)return;
      const value=option.dataset.option;
      if(q.type==="multiple"){const idx=Number(value);session.selected.includes(idx)?session.selected=session.selected.filter(x=>x!==idx):session.selected.push(idx);option.classList.toggle("selected");}
      else{session.selected=[q.type==="truefalse"?value==="true":Number(value)];$("quizRunnerBody").querySelectorAll("[data-option]").forEach(b=>b.classList.toggle("selected",b===option));}
    }
    const left=event.target.closest("[data-match-left]"),right=event.target.closest("[data-match-right]");
    if(left){matchSelections.left=Number(left.dataset.matchLeft);$("quizRunnerBody").querySelectorAll("[data-match-left]").forEach(b=>b.classList.toggle("selected",b===left));}
    if(right){matchSelections.right=Number(right.dataset.matchRight);$("quizRunnerBody").querySelectorAll("[data-match-right]").forEach(b=>b.classList.toggle("selected",b===right));}
    if(matchSelections.left!==null&&matchSelections.right!==null){session.matching[matchSelections.left]=matchSelections.right;const q=session.questions[session.index];const pair=q.pairs[matchSelections.left];const target=q.pairs[matchSelections.right];const row=document.createElement("div");row.textContent=pair.left+" → "+target.right;$("quizMatchPairs").appendChild(row);$("quizRunnerBody").querySelector('[data-match-left="'+matchSelections.left+'"]').classList.add("paired");$("quizRunnerBody").querySelector('[data-match-right="'+matchSelections.right+'"]').classList.add("paired");matchSelections={left:null,right:null};}
  });
  function getAnswer(q){
    if(q.type==="identification")return $("quizTypedAnswer").value.trim();
    if(q.type==="matching")return session.matching;
    return session.selected.slice();
  }
  function check(q,answer){
    if(q.type==="single")return answer.length===1&&answer[0]===q.answer;
    if(q.type==="truefalse")return answer.length===1&&answer[0]===q.answer;
    if(q.type==="multiple")return answer.length===q.answers.length&&q.answers.every(x=>answer.includes(x));
    if(q.type==="identification")return (q.accepted||[q.answer]).some(x=>x.toLowerCase()===answer.toLowerCase());
    if(q.type==="matching")return q.pairs.every((p,i)=>Number(answer[i])===i);
    return false;
  }
  function answerLabel(q,answer){
    if(q.type==="identification")return answer||"No answer";
    if(q.type==="matching")return q.pairs.map((p,i)=>p.left+" → "+(q.pairs[Number(answer[i])]||{}).right).join("; ");
    if(q.type==="truefalse")return answer.length?(answer[0]?"True":"False"):"No answer";
    if(q.type==="single")return answer.length?q.choices[answer[0]]:"No answer";
    if(q.type==="multiple")return answer.map(i=>q.choices[i]).join(", ")||"No answer";
    return "";
  }
  function correctLabel(q){
    if(q.type==="identification")return q.answer;
    if(q.type==="matching")return q.pairs.map(p=>p.left+" → "+p.right).join("; ");
    if(q.type==="truefalse")return q.answer?"True":"False";
    if(q.type==="single")return q.choices[q.answer];
    if(q.type==="multiple")return q.answers.map(i=>q.choices[i]).join(", ");
    return "";
  }
  function submit(){
    if(!session||session.locked)return;
    const q=session.questions[session.index],answer=getAnswer(q);
    if(q.type==="identification"&&!answer){$("quizRunnerFeedback").textContent="Type an answer before submitting.";return;}
    if(q.type==="matching"&&Object.keys(answer).length!==q.pairs.length){$("quizRunnerFeedback").textContent="Match every term before submitting.";return;}
    if((q.type==="single"||q.type==="multiple"||q.type==="truefalse")&&!answer.length){$("quizRunnerFeedback").textContent="Choose an answer first.";return;}
    scoreAnswer(q,answer,false);
  }
  function scoreAnswer(q,answer,flashcardAgain){
    const correct=flashcardAgain?false:check(q,answer);
    session.answered++;if(correct)session.score++;
    if(!correct){session.wrong.push({question:q,answer:answerLabel(q,answer),correct:correctLabel(q)});if(session.mode==="survival")session.lives--;}
    session.responses.push({question:q,correct,answer:answerLabel(q,answer),correctAnswer:correctLabel(q)});
    session.locked=true;
    $("quizRunnerScore").textContent="Score: "+session.score;
    if(session.mode==="survival")$("quizRunnerLives").textContent="Lives: "+session.lives;
    const feedback=$("quizRunnerFeedback");
    const showNow=session.explanations&&session.explanationTiming==="immediate"&&session.mode!=="exam";
    if(showNow){feedback.classList.remove("hidden");feedback.classList.add(correct?"correct":"incorrect");feedback.innerHTML='<strong>'+(correct?"Correct!":"Not quite.")+'</strong><br>'+(correct?"You selected the correct answer.":"Correct answer: "+escape(correctLabel(q))+".")+'<br>'+escape(q.explanation);}
    else if(session.mode!=="exam"){feedback.classList.remove("hidden");feedback.textContent=correct?"Correct.":"Not quite. Your answer has been recorded.";}
    $("quizRunnerBody").querySelectorAll("button,input").forEach(el=>el.disabled=true);
    $("quizSubmitAnswer").classList.add("hidden");$("quizRevealFlashcard").classList.add("hidden");$("quizFlashcardRating").classList.add("hidden");
    $("quizNextQuestion").classList.remove("hidden");
    $("quizNextQuestion").textContent=session.index===session.questions.length-1?"See results":"Next question";
    if(session.mode==="survival"&&session.lives<=0){$("quizNextQuestion").textContent="See results";}
  }
  function revealFlashcard(){
    if(!session)return;const q=session.questions[session.index];const answer=correctLabel(q);
    $("quizFlashcardAnswer").textContent=answer;$("quizFlashcardAnswer").classList.remove("hidden");
    $("quizRevealFlashcard").classList.add("hidden");$("quizFlashcardRating").classList.remove("hidden");session.flashRevealed=true;
  }
  function rateFlashcard(known){
    const q=session.questions[session.index];
    session.answered++;
    if(known){
      session.score++;
      session.responses.push({question:q,correct:true,answer:"Marked as known",correctAnswer:correctLabel(q)});
    }else{
      session.wrong.push({question:q,answer:"Marked for review",correct:correctLabel(q)});
      session.responses.push({question:q,correct:false,answer:"Marked for review",correctAnswer:correctLabel(q)});
    }
    session.locked=true;
    $("quizRunnerScore").textContent="Score: "+session.score;
    const feedback=$("quizRunnerFeedback");
    if(session.explanations&&session.explanationTiming==="immediate"){
      feedback.classList.remove("hidden");feedback.classList.add(known?"correct":"incorrect");
      feedback.innerHTML='<strong>'+(known?"Marked as known":"Added to review")+'</strong><br>'+escape(correctLabel(q))+'<br>'+escape(q.explanation);
    }
    $("quizFlashcardRating").classList.add("hidden");
    $("quizNextQuestion").classList.remove("hidden");
    $("quizNextQuestion").textContent=session.index===session.questions.length-1?"See results":"Next card";
  }
  function next(){
    if(!session)return;
    if(session.mode==="survival"&&session.lives<=0){finish();return;}
    session.locked=false;session.index++;
    if(session.mode==="mastery"&&session.index>=session.questions.length&&session.wrong.length){
      session.questions=shuffle(session.wrong.map(x=>x.question));session.wrong=[];session.index=0;session.masteryRound++;session.answered=0;
    }
    renderQuestion();
  }
  function finish(){
    if(!session||session.finished)return;session.finished=true;clearInterval(timerId);
    const total=session.responses.length||session.questions.length;
    const percentage=total?Math.round((session.score/total)*100):0;
    lastMistakes=session.wrong.map(x=>x.question);
    const attempt={id:Date.now().toString(36),title:session.title||modeNames[session.mode],score:session.score,total:total,percentage,date:new Date().toISOString(),source:"system-003",mode:session.mode,correct:session.score,incorrect:Math.max(0,total-session.score),wrongQuestions:lastMistakes.map(q=>q.id)};
    appData.quizAttempts.unshift(attempt);
    if(typeof recordActivity==="function")recordActivity("Completed "+modeNames[session.mode]+" with "+percentage+"%.");
    $("quizRunner").classList.add("hidden");$("quizResults").classList.remove("hidden");
    $("quizResultTitle").textContent=(session.title||modeNames[session.mode])+" complete";
    $("quizResultScore").textContent=percentage+"%";
    $("quizResultMessage").textContent=percentage>=80?"Strong work! Keep building your understanding.":"Keep practicing. Review the questions and try another mode.";
    $("quizResultStats").innerHTML='<span>Correct: '+session.score+'</span><span>Questions answered: '+total+'</span><span>Mode: '+escape(modeNames[session.mode])+'</span>';
    const endReview=$("quizEndExplanations");
    endReview.innerHTML=session.explanations&&session.explanationTiming==="end"?session.responses.map(r=>'<article class="quiz-end-explanation"><strong>'+(r.correct?"Correct":"Review")+' · '+escape(r.question.prompt)+'</strong><p>Your answer: '+escape(r.answer)+'<br>Answer: '+escape(r.correctAnswer)+'<br>'+escape(r.question.explanation)+'</p></article>').join(""):"";
    $("quizReviewMistakes").classList.toggle("hidden",!lastMistakes.length);
    if(typeof updateStatistics==="function")updateStatistics();if(typeof renderProgress==="function")renderProgress();
  }
  function backHome(){clearInterval(timerId);session=null;$("quizResults").classList.add("hidden");$("quizRunner").classList.add("hidden");$("quizHome").classList.remove("hidden");}
  // Route document-created quizzes through the System 003 runner so they can use its modes and explanation settings.
  const documentQuizHost=$("documentQuizLibrary");
  if(documentQuizHost){
    documentQuizHost.addEventListener("click",event=>{
      const button=event.target.closest("[data-play-document-quiz]");
      if(!button)return;
      event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
      const saved=(appData.documentQuizzes||[]).find(q=>q.id===button.dataset.playDocumentQuiz);
      if(!saved)return;
      const imported=(saved.questions||[]).map((q,i)=>{
        const base={id:q.id||("doc-"+i),prompt:q.question||"Question",explanation:q.explanation||"Review the related information in your source document."};
        if(q.type==="multiple")return {...base,type:"single",choices:q.choices||[],answer:Number(q.answer)||0};
        if(q.type==="truefalse")return {...base,type:"truefalse",answer:String(q.answer)==="true"};
        return {...base,type:"identification",answer:String(q.answer||""),accepted:[String(q.answer||"")]};
      });
      start(imported,saved.title+" · "+modeNames[selectedMode]);
    },true);
  }
  $("beginQuizSession").addEventListener("click",start);
  $("quizSubmitAnswer").addEventListener("click",submit);
  $("quizNextQuestion").addEventListener("click",next);
  $("quizRevealFlashcard").addEventListener("click",revealFlashcard);
  $("quizFlashcardAgain").addEventListener("click",()=>rateFlashcard(false));
  $("quizFlashcardKnown").addEventListener("click",()=>rateFlashcard(true));
  $("quizBackHome").addEventListener("click",backHome);
  $("quizReviewMistakes").addEventListener("click",()=>{chooseMode("review");backHome();start();});
  $("exitQuizSession").addEventListener("click",()=>{if(confirm("Exit this quiz? Your current attempt will not be counted."))backHome();});
  chooseMode("standard");
})();
