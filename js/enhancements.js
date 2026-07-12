/* Miglioramenti v3: livelli, numero domande, casi avanzati e opzioni casuali */
"use strict";

const ADVANCED_QUESTIONS = [
  {id:9001,module:"procedura",type:"mc",difficulty:"pro",q:"Durante un esercizio l’allenatore ritiene che lo studente abbia raggiunto il pass, ma il Supervisore è impegnato con un’altra coppia. Qual è la condotta più corretta?",options:["L’allenatore comunica il pass e avvisa il Supervisore dopo","L’allenatore dice che per lui è concluso, precisando che manca solo la conferma","L’allenatore mantiene lo studente nell’esercizio e richiede la verifica del Supervisore senza anticipare un giudizio","L’allenatore interrompe l’esercizio e manda lo studente in pausa"],answer:2,explain:"L’allenatore non deve anticipare il pass né dire che per lui va bene. La verifica conclusiva compete al Supervisore."},
  {id:9002,module:"allenare",type:"mc",difficulty:"pro",q:"Uno studente ripete correttamente la procedura, ma mentre la esegue si corregge da solo più volte. Come va valutata la prestazione?",options:["Corretta, perché il risultato finale è giusto","Parzialmente corretta: si concede il pass ma si annota l’insicurezza","Non stabile: l’auto-correzione va interrotta e l’esercizio ripreso sotto direzione esterna","Corretta solo se lo studente spiega ad alta voce ogni correzione"],answer:2,explain:"L’auto-allenamento e l’auto-correzione portano la persona a introvertirsi. La prestazione non è ancora stabile."},
  {id:9003,module:"esercizi",type:"mc",difficulty:"pro",q:"Nell’esercizio di ripetizione della domanda, l’interlocutore risponde con una lunga spiegazione che non risponde davvero alla domanda. Qual è la sequenza migliore?",options:["Dare riconoscimento alla spiegazione e formulare una domanda diversa","Interrompere subito e dire che sta evitando la risposta","Ascoltare senza chiudere il ciclo come se avesse risposto, attendere una pausa e ripetere la domanda come nuova","Riassumere ciò che ha detto e chiedere se conferma"],answer:2,explain:"Una deviazione non è una risposta alla domanda. La domanda va ripetuta fresca, senza farsi trascinare fuori ciclo."},
  {id:9004,module:"esercizi",type:"mc",difficulty:"pro",q:"Durante l’esercizio 11 l’interlocutore dice: “Oggi non riesco a concentrarmi perché ho un forte dolore alla schiena”. Qual è la gestione corretta?",options:["Ignorare la frase e ripetere subito la domanda","Dare un riconoscimento rapido e continuare senza approfondire","Comprendere la condizione, riconoscerla, gestirla e poi riportare l’attenzione sulla domanda","Chiudere sempre l’intera sessione"],answer:2,explain:"Una condizione personale reale va compresa, riconosciuta e gestita prima di tornare al ciclo originario."},
  {id:9005,module:"codice",type:"mc",difficulty:"pro",q:"Un allenatore non ricorda con certezza un passaggio del manuale. Quale comportamento preserva maggiormente autorevolezza e correttezza?",options:["Dare la risposta più probabile per non interrompere il ritmo","Ammettere il dubbio, consultare il materiale e mostrare allo studente dove si trova il dato","Chiedere allo studente quale risposta ritiene giusta","Rimandare la risposta alla sessione successiva senza spiegazioni"],answer:1,explain:"Il Codice richiede di ammettere di non sapere e trovare la risposta nel materiale, indicando la fonte allo studente."},
  {id:9006,module:"comando",type:"mc",difficulty:"pro",q:"Una persona esegue il comando usando molta forza fisica, senza esitazioni. Perché potrebbe comunque ricevere “Errore”?",options:["Perché l’intenzione pura richiede sempre movimenti lenti","Perché troppa forza può compensare la mancanza di intenzione pura","Perché in questi esercizi non è ammesso alcun contatto fisico","Perché l’allenatore deve opporsi a ogni comando"],answer:1,explain:"Troppa forza, troppo poca forza o persino un sorriso possono indicare che non c’è pura intenzione."},
  {id:9007,module:"procedura",type:"mc",difficulty:"pro",q:"Dopo la pausa manca uno studente. Il Supervisore è l’unica persona che sa dove potrebbe trovarsi. Cosa dovrebbe fare?",options:["Lasciare la sala per cercarlo personalmente","Mandare qualcuno a chiamarlo, restando responsabile della sala","Attendere cinque minuti per non interrompere gli altri","Far proseguire l’allenatore senza verificare l’assenza"],answer:1,explain:"Il Supervisore non deve lasciare la sala pratica: incarica qualcuno di richiamare immediatamente l’assente."},
  {id:9008,module:"allenare",type:"mc",difficulty:"pro",q:"Uno studente è distratto dal rumore e chiede di continuare in una stanza isolata. Qual è la risposta più coerente con il manuale?",options:["Accettare, perché il silenzio accelera l’apprendimento","Continuare in sala, usando le distrazioni come parte della capacità da sviluppare","Sospendere finché l’ambiente non torna perfetto","Ridurre la difficoltà dell’esercizio e togliere il provocato"],answer:1,explain:"Il mondo è pieno di distrazioni; l’esercizio deve proseguire in sala pratica e l’attenzione non deve esserne influenzata."},
  {id:9009,module:"glossario",type:"mc",difficulty:"pro",q:"Quale situazione rappresenta meglio un riconoscimento, e non una nuova domanda o un invito a continuare?",options:["“Capisco. E poi cosa è successo?”","“Perfetto.”","“In che senso?”","“Sei sicuro?”"],answer:1,explain:"Il riconoscimento comunica che il messaggio è stato ricevuto e chiude quel ciclo; non apre una nuova richiesta."},
  {id:9010,module:"speciali",type:"mc",difficulty:"pro",q:"Nel “Sandwich”, il collaboratore accetta verbalmente la correzione ma il suo accordo appare formale e poco convinto. Cosa manca?",options:["Un secondo elogio prima della correzione","Un accordo reale sul cambiamento, da ottenere prima della chiusura positiva","Una spiegazione più lunga dell’errore","La minaccia di una conseguenza"],answer:1,explain:"La terza fase richiede un accordo vero, non una semplice risposta di circostanza."},
  {id:9011,module:"rimedi",type:"mc",difficulty:"pro",q:"Una persona evita un confronto importante dicendo che “in fondo non conta molto”, anche se prima ne parlava continuamente. Quale dinamica descrive meglio il manuale?",options:["Ha rivalutato razionalmente le priorità","Sta usando il ritiro e la svalutazione dell’importanza per non affrontare","Ha raggiunto un tono di Logicità","Sta applicando correttamente il gradiente"],answer:1,explain:"Uno dei modi di reagire a ciò che non si è disposti ad affrontare è decidere che non sia importante e ritirarsi."},
  {id:9012,module:"ruoli",type:"mc",difficulty:"pro",q:"Quale decisione distingue maggiormente il Supervisore dall’Allenatore?",options:["Dare il comando VIA durante l’esercizio","Correggere un errore tecnico dello studente","Scegliere e, se necessario, sostituire l’allenatore per ottenere il risultato","Leggere allo studente il dato corretto dal manuale"],answer:2,explain:"Il Supervisore ottiene risultati tramite gli allenatori e può sostituirli; è una responsabilità manageriale del ruolo."},
  {id:9013,module:"casi",type:"mc",difficulty:"pro",q:"Durante “Che cosa fai”, lo studente dà una risposta incompleta ma sensata. Qual è l’intervento corretto dell’allenatore?",options:["Completare verbalmente la risposta e passare oltre","Fare coaching sul caso personale dello studente","Far leggere il dato corretto e ripetere la domanda per ottenere una risposta completa","Accettare la risposta perché dimostra comprensione generale"],answer:2,explain:"Non si fa coaching durante l’esercizio. Si torna al materiale e si ripete la domanda per ottenere il dato corretto."},
  {id:9014,module:"comando",type:"mc",difficulty:"pro",q:"Quale indizio segnala più chiaramente che una persona ha un “piano B” mentre impartisce un comando?",options:["Parla con tono alto","Controlla la postura dell’interlocutore","Esita o modifica il comando quando incontra resistenza","Mantiene il contatto visivo"],answer:2,explain:"L’intenzione pura non contiene alternative o dubbi. L’esitazione davanti alla resistenza rivela una seconda possibilità mentale."},
  {id:9015,module:"codice",type:"mc",difficulty:"pro",q:"Il Supervisore scopre di aver dato allo studente un’indicazione sbagliata dieci minuti prima. Qual è la scelta corretta?",options:["Correggere il dato senza citare l’errore precedente","Aspettare la fine per non interrompere la sessione","Informare lo studente dell’errore e correggersi immediatamente","Lasciare che sia l’allenatore a rettificare senza coinvolgerlo"],answer:2,explain:"Gli errori non vanno nascosti: devono essere dichiarati e corretti immediatamente."}
];

ADVANCED_QUESTIONS.forEach(q=>{ if(!QUESTIONS.some(x=>x.id===q.id)) QUESTIONS.push(q); });

let selectedDifficulty = localStorage.getItem("quiz_difficulty") || "misto";
let selectedCount = localStorage.getItem("quiz_count") || "20";

function difficultyMatch(q){
  if(selectedDifficulty === "misto") return true;
  const map = {facile:"base",medio:"media",difficile:"alta",pro:"pro"};
  return q.difficulty === map[selectedDifficulty];
}

function prepareQuestion(q){
  const copy = {...q};
  if(q.type === "mc"){
    const entries = q.options.map((text,index)=>({text,index}));
    const mixed = shuffle(entries);
    copy.options = mixed.map(x=>x.text);
    copy.answer = mixed.findIndex(x=>x.index===q.answer);
  }
  if(q.type === "match") copy.pairs = q.pairs.map(p=>({...p}));
  return copy;
}

function limitQuestions(list, mode){
  const n = selectedCount === "all" ? list.length : parseInt(selectedCount,10);
  const target = mode === "esame" ? Math.min(n || 40, list.length) : Math.min(n || list.length, list.length);
  return shuffle(list).slice(0,target).map(prepareQuestion);
}

startQuiz = function(mode, moduleId){
  let pool = QUESTIONS.filter(difficultyMatch);
  let list = [];
  state.examMode = false;

  if(mode === "modulo"){
    list = pool.filter(q=>q.module===moduleId);
    state.title = moduleIcon(moduleId)+" "+moduleName(moduleId)+" · "+labelDifficulty();
    state.currentModule = moduleId;
  } else if(mode === "completo"){
    list = pool;
    state.title = "Quiz "+labelDifficulty();
    state.currentModule = null;
  } else if(mode === "errori"){
    list = pool.filter(q=>store.wrongIds.includes(q.id));
    state.title = "Ripasso errori · "+labelDifficulty();
    state.currentModule = null;
  } else if(mode === "esame"){
    list = pool;
    state.title = "Esame simulato · "+labelDifficulty();
    state.currentModule = null;
    state.examMode = true;
  }

  list = limitQuestions(list,mode);
  if(!list.length){ toast("Nessuna domanda disponibile con questo filtro."); return; }

  state.list=list; state.idx=0; state.mode=mode;
  state.answers=list.map(q=>({id:q.id,correct:null,userText:"",userIdx:null}));
  state.answered=false;
  show("quiz");
  if(state.examMode){ state.timeLeft=list.length*EXAM_SECONDS_PER_Q; startTimer(); $("#timer").classList.remove("hidden"); }
  else { stopTimer(); $("#timer").classList.add("hidden"); }
  renderQuestion();
};

function labelDifficulty(){
  return {facile:"Facile",medio:"Medio",difficile:"Difficile",pro:"Pro",misto:"Misto"}[selectedDifficulty];
}

function injectControls(){
  if(document.getElementById("quiz-config-v3")) return;
  const modes = document.querySelector("#screen-home .card:nth-of-type(2)");
  if(!modes) return;
  const card = document.createElement("div");
  card.className="card"; card.id="quiz-config-v3";
  card.innerHTML=`<h2>Configura il quiz</h2><p class="muted">Scegli il livello e quante domande affrontare. Le opzioni cambiano ordine a ogni sessione.</p>
  <div class="config-title">Livello di difficoltà</div>
  <div class="level-grid">
    ${["facile","medio","difficile","pro","misto"].map(v=>`<button class="level-btn ${selectedDifficulty===v?'active':''}" data-level="${v}">${{facile:'Facile',medio:'Medio',difficile:'Difficile',pro:'Pro',misto:'Misto'}[v]}</button>`).join('')}
  </div>
  <div class="config-title">Numero di domande</div>
  <div class="level-grid count-grid">
    ${["10","20","40","all"].map(v=>`<button class="count-btn ${selectedCount===v?'active':''}" data-count="${v}">${v==='all'?'Tutte':v}</button>`).join('')}
  </div>
  <div class="challenge-note"><b>Modalità anti-risposta facile:</b> alternative rimescolate e, nel livello Pro, casi pratici con distrattori plausibili.</div>`;
  modes.parentNode.insertBefore(card,modes);
  card.querySelectorAll("[data-level]").forEach(b=>b.onclick=()=>{
    selectedDifficulty=b.dataset.level; localStorage.setItem("quiz_difficulty",selectedDifficulty);
    card.querySelectorAll("[data-level]").forEach(x=>x.classList.toggle("active",x===b));
  });
  card.querySelectorAll("[data-count]").forEach(b=>b.onclick=()=>{
    selectedCount=b.dataset.count; localStorage.setItem("quiz_count",selectedCount);
    card.querySelectorAll("[data-count]").forEach(x=>x.classList.toggle("active",x===b));
  });
}

const style=document.createElement("style");
style.textContent=`
.config-title{font-size:.82rem;font-weight:700;color:var(--txt-dim);text-transform:uppercase;letter-spacing:.06em;margin:16px 0 8px}
.level-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}.count-grid{grid-template-columns:repeat(4,1fr)}
.level-btn,.count-btn{cursor:pointer;background:var(--bg2);border:1px solid var(--line);color:var(--txt);border-radius:10px;padding:11px 7px;font-weight:700}
.level-btn.active,.count-btn.active{border-color:var(--gold);color:var(--gold);box-shadow:inset 0 0 0 1px var(--gold)}
.challenge-note{margin-top:15px;padding:12px;border-radius:10px;background:var(--bg2);color:var(--txt-dim);font-size:.84rem;border:1px solid var(--line)}
.badge.pro{color:#d7a6ff;border-color:#6b3f8b}
@media(max-width:560px){.level-grid{grid-template-columns:repeat(2,1fr)}.level-grid .level-btn:last-child{grid-column:span 2}.count-grid{grid-template-columns:repeat(4,1fr)}.count-grid .count-btn:last-child{grid-column:auto}}
`;
document.head.appendChild(style);

document.addEventListener("DOMContentLoaded",()=>{ injectControls(); renderHome(); });
