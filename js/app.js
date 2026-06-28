/* ============================================================
   QUIZ SUPERVISORE DI SALA PRATICA - logica applicazione
   100% offline, nessuna dipendenza esterna.
   Salvataggio progressi in localStorage.
   ============================================================ */
"use strict";

const STORE_KEY = "quiz_supervisore_v1";
const PASS_THRESHOLD = 70;            // % per superare l'esame
const EXAM_COUNT = 40;                // domande nell'esame simulato
const EXAM_SECONDS_PER_Q = 60;        // tempo per domanda nell'esame

/* ---------- Stato ---------- */
let state = {
  list: [],          // domande della sessione corrente
  idx: 0,            // indice corrente
  answers: [],       // {id, correct(bool/null), userText, userIdx}
  mode: "",          // 'modulo' | 'completo' | 'esame' | 'errori'
  title: "",
  answered: false,   // domanda corrente già verificata?
  timer: null,
  timeLeft: 0,
  examMode: false
};

/* ---------- Persistenza ---------- */
function loadStore(){
  try{ return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
  catch(e){ return {}; }
}
function saveStore(s){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(s)); }catch(e){} }
let store = loadStore();
if(!store.wrongIds) store.wrongIds = [];
if(!store.moduleScores) store.moduleScores = {};
if(!store.history) store.history = [];

/* ---------- Util ---------- */
const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; }
function esc(s){ return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
function moduleName(id){ const m = MODULES.find(x=>x.id===id); return m?m.name:id; }
function moduleIcon(id){ const m = MODULES.find(x=>x.id===id); return m?m.icon:"•"; }
function toast(msg){
  let t=$("#toast"); t.textContent=msg; t.classList.add("show");
  clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove("show"),1800);
}

/* ---------- Navigazione schermate ---------- */
function show(screen){
  ["home","quiz","result"].forEach(s=>$("#screen-"+s).classList.add("hidden"));
  $("#screen-"+screen).classList.remove("hidden");
  window.scrollTo({top:0,behavior:"smooth"});
}

/* ============================================================
   HOME
   ============================================================ */
function renderHome(){
  $("#stat-total").textContent = QUESTIONS.length;
  $("#stat-modules").textContent = MODULES.length;
  $("#stat-wrong").textContent = store.wrongIds.length;
  const best = store.history.length ? Math.max(...store.history.map(h=>h.pct)) : 0;
  $("#stat-best").textContent = best + "%";

  // bottone "ripassa errori"
  const wrongBtn = $("#mode-errori");
  if(store.wrongIds.length===0){ wrongBtn.setAttribute("disabled","true"); }
  else { wrongBtn.removeAttribute("disabled"); }
  $("#mode-errori .d").textContent = store.wrongIds.length===0
    ? "Nessun errore salvato. Completa un quiz per popolare il ripasso."
    : `Riproponi le ${store.wrongIds.length} domande sbagliate finché non le superi tutte.`;

  // lista moduli
  const grid = $("#module-grid");
  grid.innerHTML = "";
  MODULES.forEach(m=>{
    const cnt = QUESTIONS.filter(q=>q.module===m.id).length;
    const sc = store.moduleScores[m.id];
    const chip = sc!=null ? `<span class="score-chip">★ ${sc}%</span>` : "";
    const el = document.createElement("button");
    el.className = "mod-item";
    el.innerHTML = `<span class="left"><span class="ic">${m.icon}</span><span class="nm">${esc(m.name)}</span></span>
                    <span class="left">${chip}<span class="cnt">${cnt}</span></span>`;
    el.onclick = ()=> startQuiz("modulo", m.id);
    grid.appendChild(el);
  });
}

/* ============================================================
   AVVIO QUIZ
   ============================================================ */
function startQuiz(mode, moduleId){
  let list = [];
  state.examMode = false;
  if(mode==="modulo"){
    list = QUESTIONS.filter(q=>q.module===moduleId);
    state.title = moduleIcon(moduleId)+" "+moduleName(moduleId);
    state.currentModule = moduleId;
  } else if(mode==="completo"){
    list = shuffle(QUESTIONS);
    state.title = "Quiz completo (tutte le domande)";
    state.currentModule = null;
  } else if(mode==="errori"){
    list = QUESTIONS.filter(q=>store.wrongIds.includes(q.id));
    list = shuffle(list);
    state.title = "Ripasso degli errori";
    state.currentModule = null;
  } else if(mode==="esame"){
    list = shuffle(QUESTIONS).slice(0, Math.min(EXAM_COUNT, QUESTIONS.length));
    state.title = "Esame finale simulato";
    state.currentModule = null;
    state.examMode = true;
  }
  if(list.length===0){ toast("Nessuna domanda disponibile."); return; }

  state.list = list;
  state.idx = 0;
  state.mode = mode;
  state.answers = list.map(q=>({id:q.id, correct:null, userText:"", userIdx:null}));
  state.answered = false;

  show("quiz");

  if(state.examMode){
    state.timeLeft = list.length * EXAM_SECONDS_PER_Q;
    startTimer();
    $("#timer").classList.remove("hidden");
  } else {
    stopTimer();
    $("#timer").classList.add("hidden");
  }
  renderQuestion();
}

/* ---------- Timer (esame) ---------- */
function startTimer(){
  stopTimer();
  updateTimerLabel();
  state.timer = setInterval(()=>{
    state.timeLeft--;
    updateTimerLabel();
    if(state.timeLeft<=0){ stopTimer(); toast("Tempo scaduto!"); finishQuiz(); }
  },1000);
}
function stopTimer(){ if(state.timer){ clearInterval(state.timer); state.timer=null; } }
function updateTimerLabel(){
  const m=Math.floor(state.timeLeft/60), s=state.timeLeft%60;
  const el=$("#timer");
  el.textContent = "⏱ "+String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");
  el.classList.toggle("danger", state.timeLeft<=30);
}

/* ============================================================
   RENDER DOMANDA
   ============================================================ */
function renderQuestion(){
  const q = state.list[state.idx];
  const ans = state.answers[state.idx];
  state.answered = ans.correct!==null;

  // top meta
  $("#q-counter").textContent = `Domanda ${state.idx+1} / ${state.list.length}`;
  $("#q-mode-title").textContent = state.title;
  const typeLabel = {mc:"Scelta multipla",tf:"Vero / Falso",match:"Abbinamento",open:"Domanda aperta"}[q.type];
  $("#q-badges").innerHTML =
    `<span class="badge type">${typeLabel}</span> <span class="badge ${q.difficulty}">${q.difficulty}</span>`;
  $("#progress-fill").style.width = ((state.idx)/state.list.length*100)+"%";

  // testo
  $("#q-module").textContent = moduleIcon(q.module)+" "+moduleName(q.module);
  $("#q-text").textContent = q.q;

  // body
  const body = $("#q-body");
  body.innerHTML = "";
  if(q.type==="mc") body.appendChild(buildMC(q,ans));
  else if(q.type==="tf") body.appendChild(buildTF(q,ans));
  else if(q.type==="open") body.appendChild(buildOpen(q,ans));
  else if(q.type==="match") body.appendChild(buildMatch(q,ans));

  // feedback
  const fb = $("#feedback");
  fb.className="feedback"; fb.innerHTML="";

  // footer buttons
  $("#btn-check").classList.toggle("hidden", state.answered);
  $("#btn-next").classList.toggle("hidden", !state.answered);
  $("#btn-next").textContent = (state.idx===state.list.length-1) ? "Vedi risultati →" : "Avanti →";
  $("#btn-prev").classList.toggle("hidden", state.idx===0 || state.examMode);

  // se già risposto (navigazione indietro/avanti), ripristina feedback
  if(state.answered) restoreAnswered(q,ans);
}

/* ----- Scelta multipla ----- */
function buildMC(q,ans){
  const wrap=document.createElement("div"); wrap.className="options";
  q.options.forEach((opt,i)=>{
    const b=document.createElement("button");
    b.className="opt"; b.dataset.i=i;
    b.innerHTML=`<span class="mark">${String.fromCharCode(65+i)}</span><span>${esc(opt)}</span>`;
    b.onclick=()=>{ $$("#q-body .opt").forEach(o=>o.classList.remove("sel")); b.classList.add("sel"); ans.userIdx=i; };
    wrap.appendChild(b);
  });
  return wrap;
}
/* ----- Vero/Falso ----- */
function buildTF(q,ans){
  const wrap=document.createElement("div"); wrap.className="tf-row";
  [["Vero",true],["Falso",false]].forEach(([lab,val])=>{
    const b=document.createElement("button");
    b.className="opt"; b.dataset.val=val;
    b.innerHTML=`<span>${lab}</span>`;
    b.onclick=()=>{ $$("#q-body .opt").forEach(o=>o.classList.remove("sel")); b.classList.add("sel"); ans.userIdx=val; };
    wrap.appendChild(b);
  });
  return wrap;
}
/* ----- Aperta ----- */
function buildOpen(q,ans){
  const wrap=document.createElement("div"); wrap.className="open-area";
  const ta=document.createElement("textarea");
  ta.id="open-input"; ta.placeholder="Scrivi qui la tua risposta, poi premi «Verifica» per confrontarla con la risposta modello…";
  ta.value=ans.userText||"";
  ta.oninput=()=>{ ans.userText=ta.value; };
  wrap.appendChild(ta);
  return wrap;
}
/* ----- Abbinamento ----- */
function buildMatch(q,ans){
  const wrap=document.createElement("div"); wrap.className="match-area";
  const rights = shuffle(q.pairs.map(p=>p.right));
  if(!ans.matchSel) ans.matchSel = q.pairs.map(()=>"");
  q.pairs.forEach((p,i)=>{
    const row=document.createElement("div"); row.className="match-row"; row.dataset.i=i;
    const ml=document.createElement("div"); ml.className="ml"; ml.textContent=p.left;
    const sel=document.createElement("select");
    sel.innerHTML = `<option value="">— scegli —</option>` +
      rights.map(r=>`<option value="${esc(r)}" ${ans.matchSel[i]===r?"selected":""}>${esc(r)}</option>`).join("");
    sel.onchange=()=>{ ans.matchSel[i]=sel.value; };
    row.appendChild(ml); row.appendChild(sel);
    wrap.appendChild(row);
  });
  return wrap;
}

/* ============================================================
   VERIFICA RISPOSTA
   ============================================================ */
function checkAnswer(){
  const q=state.list[state.idx];
  const ans=state.answers[state.idx];

  if(q.type==="mc"){
    if(ans.userIdx==null){ toast("Seleziona una risposta."); return; }
    ans.correct = (ans.userIdx===q.answer);
    revealMC(q,ans);
    showFeedback(q,ans.correct);
  }
  else if(q.type==="tf"){
    if(ans.userIdx==null){ toast("Seleziona Vero o Falso."); return; }
    ans.correct = (ans.userIdx===q.answer);
    revealTF(q,ans);
    showFeedback(q,ans.correct);
  }
  else if(q.type==="match"){
    if(ans.matchSel.some(v=>!v)){ toast("Completa tutti gli abbinamenti."); return; }
    let allOk=true;
    q.pairs.forEach((p,i)=>{
      const row=$(`#q-body .match-row[data-i="${i}"]`);
      const ok = ans.matchSel[i]===p.right;
      if(!ok) allOk=false;
      row.classList.add(ok?"correct":"wrong");
      row.querySelector("select").disabled=true;
      if(!ok){
        const sol=document.createElement("div"); sol.className="match-sol";
        sol.innerHTML=`Corretto: <b>${esc(p.right)}</b>`;
        row.appendChild(sol);
      }
    });
    ans.correct=allOk;
    showFeedback(q,allOk);
  }
  else if(q.type==="open"){
    // autovalutazione: mostra modello, l'utente si valuta
    if(!ans.userText.trim()){ toast("Scrivi una risposta prima di verificare."); return; }
    $("#open-input").disabled=true;
    showOpenFeedback(q,ans);
    return; // correct verrà impostato dall'autovalutazione
  }

  state.answered=true;
  afterAnswered();
}

function revealMC(q,ans){
  $$("#q-body .opt").forEach(o=>{
    const i=parseInt(o.dataset.i,10); o.classList.add("disabled");
    if(i===q.answer) o.classList.add("correct");
    if(i===ans.userIdx && ans.userIdx!==q.answer) o.classList.add("wrong");
  });
}
function revealTF(q,ans){
  $$("#q-body .opt").forEach(o=>{
    const val = o.dataset.val==="true"; o.classList.add("disabled");
    if(val===q.answer) o.classList.add("correct");
    if(val===ans.userIdx && ans.userIdx!==q.answer) o.classList.add("wrong");
  });
}

/* feedback chiuse/match */
function showFeedback(q,ok){
  const fb=$("#feedback");
  fb.className="feedback show "+(ok?"ok":"no");
  fb.innerHTML =
    `<div class="head">${ok?"✓ Corretto!":"✗ Sbagliato"}</div>
     <div class="explain"><b>Spiegazione.</b> ${esc(q.explain)}</div>`;
}

/* feedback aperta + autovalutazione */
function showOpenFeedback(q,ans){
  $("#btn-check").classList.add("hidden");
  const fb=$("#feedback");
  fb.className="feedback show";
  fb.innerHTML =
    `<div class="head" style="color:var(--gold)">📝 Confronta la tua risposta</div>
     <div class="model"><div class="lbl">Risposta modello</div>${esc(q.model)}</div>
     <div class="explain"><b>Riferimento.</b> ${esc(q.explain)}</div>
     <div class="self-eval">
        <span class="q">In coscienza, la tua risposta era corretta/completa?</span>
        <button class="btn gold" id="self-ok">✓ Corretta</button>
        <button class="btn secondary" id="self-no">✗ Da rivedere</button>
     </div>`;
  $("#self-ok").onclick=()=>{ ans.correct=true; state.answered=true; lockSelf(true); afterAnswered(); };
  $("#self-no").onclick=()=>{ ans.correct=false; state.answered=true; lockSelf(false); afterAnswered(); };
}
function lockSelf(ok){
  const se=$(".self-eval");
  if(se) se.innerHTML = ok
    ? `<span class="q" style="color:var(--green)">Hai segnato: ✓ Corretta</span>`
    : `<span class="q" style="color:var(--red)">Hai segnato: ✗ Da rivedere (aggiunta agli errori)</span>`;
}

/* dopo che una domanda è stata verificata */
function afterAnswered(){
  $("#btn-check").classList.add("hidden");
  $("#btn-next").classList.remove("hidden");
  $("#progress-fill").style.width = ((state.idx+1)/state.list.length*100)+"%";
}

/* ripristino visuale se torno su una domanda già risposta */
function restoreAnswered(q,ans){
  if(q.type==="mc"){ revealMC(q,ans); showFeedback(q,ans.correct); }
  else if(q.type==="tf"){ revealTF(q,ans); showFeedback(q,ans.correct); }
  else if(q.type==="match"){
    q.pairs.forEach((p,i)=>{
      const row=$(`#q-body .match-row[data-i="${i}"]`);
      const ok=ans.matchSel[i]===p.right;
      row.classList.add(ok?"correct":"wrong");
      const sel=row.querySelector("select"); sel.value=ans.matchSel[i]; sel.disabled=true;
      if(!ok){ const sol=document.createElement("div"); sol.className="match-sol"; sol.innerHTML=`Corretto: <b>${esc(p.right)}</b>`; row.appendChild(sol); }
    });
    showFeedback(q,ans.correct);
  }
  else if(q.type==="open"){
    const ta=$("#open-input"); if(ta){ ta.value=ans.userText; ta.disabled=true; }
    const fb=$("#feedback");
    fb.className="feedback show";
    fb.innerHTML =
      `<div class="head" style="color:var(--gold)">📝 Risposta modello</div>
       <div class="model"><div class="lbl">Risposta modello</div>${esc(q.model)}</div>
       <div class="explain"><b>Riferimento.</b> ${esc(q.explain)}</div>
       <div class="self-eval"><span class="q" style="color:${ans.correct?'var(--green)':'var(--red)'}">
         Hai segnato: ${ans.correct?'✓ Corretta':'✗ Da rivedere'}</span></div>`;
  }
  $("#btn-check").classList.add("hidden");
  $("#btn-next").classList.remove("hidden");
}

/* ============================================================
   NAVIGAZIONE
   ============================================================ */
function nextQuestion(){
  if(state.idx===state.list.length-1){ finishQuiz(); return; }
  state.idx++; renderQuestion();
}
function prevQuestion(){
  if(state.idx===0) return;
  state.idx--; renderQuestion();
}

/* ============================================================
   FINE QUIZ + RISULTATI
   ============================================================ */
function finishQuiz(){
  stopTimer();
  const total=state.answers.length;
  const answered=state.answers.filter(a=>a.correct!==null);
  const correct=state.answers.filter(a=>a.correct===true).length;
  const pct=Math.round(correct/total*100);

  // aggiorna errori salvati
  state.answers.forEach(a=>{
    if(a.correct===false){ if(!store.wrongIds.includes(a.id)) store.wrongIds.push(a.id); }
    else if(a.correct===true){ store.wrongIds = store.wrongIds.filter(id=>id!==a.id); }
  });
  // punteggio per modulo (solo modalità modulo)
  if(state.mode==="modulo" && state.currentModule){
    store.moduleScores[state.currentModule]=pct;
  }
  // history
  store.history.push({mode:state.mode,pct,date:Date.now(),total});
  if(store.history.length>50) store.history=store.history.slice(-50);
  saveStore(store);

  renderResult(pct,correct,total,answered.length);
  show("result");
}

function renderResult(pct,correct,total,answeredCount){
  const pass = pct>=PASS_THRESHOLD;
  const hero=$("#result-hero");
  let msg;
  if(pct>=90) msg="Eccellente! Padronanza da Supervisore.";
  else if(pct>=PASS_THRESHOLD) msg="Superato. Buona preparazione.";
  else if(pct>=50) msg="Quasi. Ripassa gli errori e riprova.";
  else msg="Da consolidare. Rivedi il materiale e i moduli.";

  hero.innerHTML =
    `<div class="pct ${pass?'pass':'fail'}">${pct}%</div>
     <div class="msg">${msg}</div>
     <div class="sub">${correct} corrette su ${total}${state.examMode?` · soglia esame ${PASS_THRESHOLD}%`:""}</div>`;

  // revisione
  const rev=$("#result-review"); rev.innerHTML="";
  const wrongAnswers = state.answers.filter(a=>a.correct===false);
  if(wrongAnswers.length===0){
    rev.innerHTML=`<p class="muted" style="margin-top:8px">Nessun errore in questa sessione. 👏</p>`;
  } else {
    const h=document.createElement("h3");
    h.style.cssText="margin:18px 0 4px;font-size:1rem";
    h.textContent=`Da rivedere (${wrongAnswers.length})`;
    rev.appendChild(h);
    wrongAnswers.forEach(a=>{
      const q=QUESTIONS.find(x=>x.id===a.id);
      const item=document.createElement("div"); item.className="review-item";
      let userStr="", correctStr="";
      if(q.type==="mc"){ userStr=a.userIdx!=null?q.options[a.userIdx]:"(nessuna)"; correctStr=q.options[q.answer]; }
      else if(q.type==="tf"){ userStr=a.userIdx===true?"Vero":a.userIdx===false?"Falso":"(nessuna)"; correctStr=q.answer?"Vero":"Falso"; }
      else if(q.type==="open"){ userStr="(autovalutata: da rivedere)"; correctStr=q.model; }
      else if(q.type==="match"){ userStr="(abbinamenti)"; correctStr=q.pairs.map(p=>p.left+" → "+p.right).join("; "); }
      item.innerHTML=
        `<div class="rq">${moduleIcon(q.module)} ${esc(q.q)}</div>
         <div class="ra"><span class="lab">La tua risposta:</span> <span class="bad">${esc(userStr)}</span></div>
         <div class="ra"><span class="lab">Corretta:</span> <span class="good">${esc(correctStr)}</span></div>
         <div class="ra" style="color:var(--txt-dim);margin-top:6px">${esc(q.explain)}</div>`;
      rev.appendChild(item);
    });
  }

  // bottone ripassa errori sessione
  $("#btn-retry-wrong").classList.toggle("hidden", wrongAnswers.length===0);
}

/* ============================================================
   EVENTI / INIT
   ============================================================ */
function bind(){
  $("#mode-completo").onclick=()=>startQuiz("completo");
  $("#mode-esame").onclick=()=>startQuiz("esame");
  $("#mode-errori").onclick=()=>{ if(store.wrongIds.length) startQuiz("errori"); };

  $("#btn-check").onclick=checkAnswer;
  $("#btn-next").onclick=nextQuestion;
  $("#btn-prev").onclick=prevQuestion;
  $("#btn-quit").onclick=()=>{ if(confirm("Uscire dal quiz? I progressi della sessione corrente andranno persi.")){ stopTimer(); renderHome(); show("home"); } };

  $("#btn-home").onclick=()=>{ renderHome(); show("home"); };
  $("#btn-retry-wrong").onclick=()=>{ renderHome(); startQuiz("errori"); };

  $("#btn-reset").onclick=()=>{
    if(confirm("Azzerare tutti i progressi salvati (punteggi ed errori)?")){
      store={wrongIds:[],moduleScores:{},history:[]}; saveStore(store); renderHome(); toast("Progressi azzerati.");
    }
  };

  // tastiera
  document.addEventListener("keydown",e=>{
    if($("#screen-quiz").classList.contains("hidden")) return;
    if(e.key==="Enter"){
      if(!state.answered){ checkAnswer(); }
      else { nextQuestion(); }
    }
  });
}

document.addEventListener("DOMContentLoaded",()=>{
  bind();
  renderHome();
  show("home");
});
