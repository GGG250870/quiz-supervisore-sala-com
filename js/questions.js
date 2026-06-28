/* ============================================================
   QUIZ SUPERVISORE DI SALA PRATICA / SALA COM - OSM
   Database domande
   Fonti:
   - "Il Manuale del Supervisore di Sala Pratica" (vers. nov24, agg. 28/03/25)
   - Slide "PRINCIPI DEL COMANDO" (Bologna 28-29-30 Maggio 2026)
   - Slide "TRAINING COM 2 / SALA COMUNICAZIONE"
   Tipi domanda: mc (scelta multipla), tf (vero/falso),
                 match (abbinamento), open (aperta + autovalutazione)
   ============================================================ */

const MODULES = [
  { id: "codice",          name: "Il Codice del Supervisore",        icon: "📜" },
  { id: "ruoli",           name: "Ruoli e Definizioni",              icon: "🎖️" },
  { id: "glossario",       name: "Glossario",                        icon: "📖" },
  { id: "procedura",       name: "Procedura di Gestione Sala",       icon: "🗂️" },
  { id: "allenare",        name: "Allenare / Guidare lo Studente",   icon: "🏋️" },
  { id: "esercizi",        name: "I 13 Esercizi (Comunicare da Leader)", icon: "🎯" },
  { id: "speciali",        name: "Esercizi Speciali e Vendite",      icon: "🧩" },
  { id: "comando",         name: "Principi del Comando (Es. 6-9)",   icon: "👑" },
  { id: "casi",            name: "Casi Pratici 'Che Cosa Fai'",      icon: "🚑" },
  { id: "rimedi",          name: "Rimedi, Confronto e Policy",       icon: "🛡️" }
];

const QUESTIONS = [

/* ============== MODULO 1 - IL CODICE DEL SUPERVISORE ============== */
{
  id: 1, module: "codice", type: "mc", difficulty: "base",
  q: "Secondo la Premessa del manuale, se un cliente esce dalla sala pratica con un tono basso, dubbioso o arrabbiato, cosa significa?",
  options: [
    "Che ha solo bisogno di una pausa più lunga",
    "Che al 99% è un cliente che stiamo per perdere",
    "Che l'esercizio è stato troppo facile",
    "Che bisogna cambiare allenatore ma il cliente resterà"
  ],
  answer: 1,
  explain: "Premessa: «Se un cliente esce dalla sala pratica con un tono basso, dubbioso o arrabbiato, sappi che al 99% è un cliente che stiamo per perdere». Per questo ogni cliente deve uscire su di tono."
},
{
  id: 2, module: "codice", type: "open", difficulty: "media",
  q: "Qual è lo SCOPO del ruolo del Supervisore di Sala Pratica così come definito nella premessa del manuale?",
  model: "Portare la persona che viene ad allenarsi a diventare migliore nella comunicazione in uscita e più efficace nelle comunicazioni in genere, senza che queste lo influenzino eccessivamente.",
  keywords: ["migliore", "comunicazione in uscita", "efficace", "senza", "influenzino"],
  explain: "Premessa – SCOPO: «portare la persona che viene ad allenarsi in questa classe a diventare migliore nella comunicazione in uscita e più efficace nelle comunicazioni in genere senza che queste lo influenzino eccessivamente»."
},
{
  id: 3, module: "codice", type: "mc", difficulty: "media",
  q: "Nell'organigramma, a chi fa capo il ruolo del Supervisore di Sala Pratica?",
  options: [
    "Direttamente al cliente",
    "Al Responsabile MBS (DT) che cura la gestione dei clienti iscritti alla classe",
    "Al singolo allenatore più esperto",
    "All'area Vendite"
  ],
  answer: 1,
  explain: "Premessa – ORGANIGRAMMA: «questo ruolo fa capo al Responsabile MBS (DT) che cura la gestione dei clienti iscritti alla classe»."
},
{
  id: 4, module: "codice", type: "tf", difficulty: "media",
  q: "Vero o Falso: il Supervisore e l'Allenatore devono stigmatizzare l'errore di uno studente in maniera brutale (chiaro, diretto) e nel farlo mantenere comunque una buona sintonia.",
  answer: true,
  explain: "Regola 2 del Codice: stigmatizzare l'errore «in maniera brutale (chiaro, diretto)» mantenendo buona sintonia (Punti di contatto/Accordo, Feeling, Comunicazione). Brutale = chiaro e diretto, NON aggressivo."
},
{
  id: 5, module: "codice", type: "mc", difficulty: "media",
  q: "Cosa prevede il Codice riguardo alla 'ignoranza' dello studente (Regola 4)?",
  options: [
    "L'allenatore deve spazientirsi per accelerare l'apprendimento",
    "L'allenatore deve avere elevata tolleranza e desiderare di ripetere ogni dato non compreso tutte le volte necessarie",
    "Lo studente che non capisce va sostituito",
    "Si ripete il dato al massimo due volte, poi si passa oltre"
  ],
  answer: 1,
  explain: "Regola 4: «L'Allenatore deve avere sempre una elevata tolleranza della \"ignoranza\" dello studente, e deve desiderare di ripetere ogni dato non compreso tutte le volte necessarie allo studente per capirlo ed acquisire massa su quel dato»."
},
{
  id: 6, module: "codice", type: "tf", difficulty: "media",
  q: "Vero o Falso: durante la formazione l'Allenatore può istruire un 'caso' nella sua relazione con lo studente e discutere con lui di problemi personali.",
  answer: false,
  explain: "Regola 5: «L'Allenatore NON istruisce un \"caso\" nella sua relazione con il suo studente, né discute o parla con lui di problemi personali»."
},
{
  id: 7, module: "codice", type: "mc", difficulty: "media",
  q: "Secondo la Regola 8 del Codice, cosa deve fare il Supervisore o l'Allenatore se non sa rispondere a una domanda sul materiale?",
  options: [
    "Inventare una risposta plausibile per non perdere autorevolezza",
    "Cambiare argomento",
    "Ammetterlo sempre e trovare la risposta nel materiale, così da dire allo studente dove trovarla",
    "Rimandare la domanda al cliente stesso"
  ],
  answer: 2,
  explain: "Regola 8: se non sa rispondere deve «sempre ammetterlo e trovare la risposta nel materiale, così da poter dire allo studente dove trovarla», indirizzandolo alla sorgente dei dati."
},
{
  id: 8, module: "codice", type: "tf", difficulty: "base",
  q: "Vero o Falso: il Supervisore e l'Allenatore non devono mai mentire, ingannare o dare indicazioni sbagliate allo studente riguardo ai materiali.",
  answer: true,
  explain: "Regola 9: devono essere sempre onesti con lo studente riguardo ai materiali."
},
{
  id: 9, module: "codice", type: "tf", difficulty: "base",
  q: "Vero o Falso: è ammesso che il Supervisore o l'Allenatore si coinvolga emozionalmente con gli studenti, anche a livello affettivo/sessuale, mentre è in formazione con lui.",
  answer: false,
  explain: "Regola 13: «non devono coinvolgersi emozionalmente con gli studenti, soprattutto a livello affettivo/sessuale (mentre sono in formazione con lui)»."
},
{
  id: 10, module: "codice", type: "mc", difficulty: "media",
  q: "Secondo il Codice, quando il Supervisore o l'Allenatore commette un errore, cosa deve fare (Regola 14)?",
  options: [
    "Nasconderlo per mantenere l'autorevolezza",
    "Informare lo studente di averlo fatto e correggersi immediatamente, senza mai nascondere l'errore",
    "Attendere la fine dell'esercizio per comunicarlo",
    "Correggersi solo se lo studente se ne accorge"
  ],
  answer: 1,
  explain: "Regola 14: deve informare lo studente di aver commesso l'errore e correggersi immediatamente. «Non devono mai nascondere il fatto che hanno commesso un errore»."
},
{
  id: 11, module: "codice", type: "tf", difficulty: "media",
  q: "Vero o Falso: dopo aver lasciato allo studente il controllo o essersi lasciato gestire da lui per un'esercitazione, il Supervisore/Allenatore deve sempre riprendere il controllo dello studente.",
  answer: true,
  explain: "Regola 17 del Codice."
},
{
  id: 12, module: "codice", type: "tf", difficulty: "base",
  q: "Vero o Falso: il Supervisore e l'Allenatore sono sempre nel Qui ed Ora.",
  answer: true,
  explain: "Regola 21 del Codice."
},
{
  id: 13, module: "codice", type: "mc", difficulty: "media",
  q: "La Regola 23 del Codice afferma che il Supervisore e l'Allenatore sono causativi. Quale frase la completa?",
  options: [
    "Se lo sono, il cliente non se ne accorge",
    "Se lo sono, anche il cliente lo è. Causatività genera causatività",
    "La causatività è secondaria al rispetto degli orari",
    "Solo il cliente deve essere causativo"
  ],
  answer: 1,
  explain: "Regola 23: «Il Supervisore e l'Allenatore sono causativi! Se lo sono, anche il cliente lo è. Causatività genera causatività»."
},
{
  id: 14, module: "codice", type: "mc", difficulty: "alta",
  q: "Secondo la Regola 22, cosa deve fare il Supervisore/Allenatore se ha un tono poco performante?",
  options: [
    "Continuare comunque, il tono non influisce sull'allenamento",
    "Trovare un metodo per ricaricarsi; altrimenti il Supervisore avvisa il DT della MBS per un'eventuale sostituzione",
    "Prendersi l'intera giornata libera",
    "Chiedere al cliente di guidare l'esercizio"
  ],
  answer: 1,
  explain: "Regola 22: devono lavorare al loro tono affinché sia sempre alto; se è poco performante trovano un metodo per ricaricarsi, altrimenti si avvisa il DT per eventuale sostituzione."
},
{
  id: 15, module: "codice", type: "tf", difficulty: "alta",
  q: "Vero o Falso: secondo la Regola 19, il Supervisore e l'Allenatore sono terminali stabili e indicano la strada verso il dato stabile, ma non saranno mai dogmatici o dittatoriali nei riguardi degli studenti.",
  answer: true,
  explain: "Regola 19 del Codice."
},
{
  id: 16, module: "codice", type: "open", difficulty: "alta",
  q: "Elenca almeno 4 delle 'Regole del gioco' (il Codice) che Supervisore e Allenatore devono rispettare.",
  model: "Esempi: (1) dirigere lo studente alla sorgente dei dati; (2) stigmatizzare l'errore in modo brutale mantenendo sintonia; (3) rimanere in buona affinità; (4) elevata tolleranza dell'ignoranza; (5) non istruire un caso/non parlare di problemi personali; (8) ammettere se non si sa rispondere e trovare la risposta nel materiale; (9) mai mentire; (11) essere un buon esempio; (13) non coinvolgersi emozionalmente; (14) ammettere i propri errori; (17) riprendere sempre il controllo; (21) essere nel Qui ed Ora; (23) essere causativi.",
  keywords: ["sorgente", "errore", "affinità", "tolleranza", "caso", "esempio", "controllo", "qui ed ora", "causativi", "onest"],
  explain: "Le 23 regole del Codice del Supervisore (pp. 5-6 del manuale). Valuta corretta se hai citato almeno 4 regole reali."
},
{
  id: 17, module: "codice", type: "mc", difficulty: "alta",
  q: "La Regola 16 dice che il Supervisore e l'Allenatore, in una certa misura, devono essere ___ nel rapporto con lo studente.",
  options: ["pan-determinati", "auto-determinati", "etero-determinati", "indeterminati"],
  answer: 0,
  explain: "Regola 16: «devono essere pan-determinati nel rapporto con lo studente» (determinare per sé e per l'altro, nell'interesse della relazione/formazione)."
},
{
  id: 18, module: "codice", type: "tf", difficulty: "media",
  q: "Vero o Falso: la Regola 1 prevede di non trascurare mai l'opportunità di dirigere uno studente direttamente alla sorgente dei dati della MBS.",
  answer: true,
  explain: "Regola 1 del Codice."
},
{
  id: 19, module: "codice", type: "mc", difficulty: "base",
  q: "La Regola 11 stabilisce che Supervisore e Allenatore devono rappresentare un buon esempio. In che modo?",
  options: [
    "Parlando il più possibile per dimostrare competenza",
    "Dando dimostrazioni corrette, essendo puntuali e vestendo in maniera appropriata",
    "Arrivando dopo gli studenti per controllarli all'ingresso",
    "Evitando di eseguire personalmente gli esercizi"
  ],
  answer: 1,
  explain: "Regola 11: dare dimostrazioni corrette, essere puntuale e vestire in maniera appropriata."
},

/* ============== MODULO 2 - RUOLI E DEFINIZIONI ============== */
{
  id: 20, module: "ruoli", type: "mc", difficulty: "base",
  q: "Chi è il Supervisore secondo il manuale?",
  options: [
    "Un cliente esperto che si offre volontario",
    "Un Manager esperto, garante del corretto funzionamento della Sala Pratica, che si accerta che tutte le persone escano con un tono più elevato di quando sono entrate",
    "L'allenatore con più anzianità",
    "Un osservatore esterno che valuta gli allenatori"
  ],
  answer: 1,
  explain: "«È un Manager esperto, il garante del corretto funzionamento della Sala Pratica… È la persona che si accerta che tutte le persone quando escono dalla pratica hanno un tono più elevato di quando sono entrate»."
},
{
  id: 21, module: "ruoli", type: "mc", difficulty: "base",
  q: "Chi è l'Allenatore secondo il manuale?",
  options: [
    "Un consulente esperto nell'esecuzione degli esercizi, che sta vincendo nella sua attività e ha la responsabilità di far vincere il cliente sull'esercizio che sta eseguendo",
    "Il responsabile finale della sala pratica",
    "La persona che decide quali esercizi assegnare",
    "Chi firma gli attestati di fine percorso"
  ],
  answer: 0,
  explain: "«È un consulente esperto nell'esecuzione degli esercizi… ha studiato e applicato tutti gli esercizi che allena. È la persona che ha la responsabilità di far vincere il cliente sull'esercizio che sta eseguendo»."
},
{
  id: 22, module: "ruoli", type: "tf", difficulty: "media",
  q: "Vero o Falso: il Supervisore allena personalmente gli studenti negli esercizi.",
  answer: false,
  explain: "«Il Supervisore NON allena, ottiene risultati tramite gli allenatori e fa tutte le opportune correzioni al fine di ottenere il risultato; anche sostituire un allenatore»."
},
{
  id: 23, module: "ruoli", type: "open", difficulty: "alta",
  q: "Quali sono i tre attributi/punti del dirigente che il Supervisore applica?",
  model: "1) Essere in grado di eseguire qualsiasi lavoro assegnato ai propri collaboratori diretti meglio di loro. 2) Avere eccellenti relazioni con le persone e aiutarle a comprendere i loro doveri, i modi di eseguirli e le relazioni con gli altri lavori. 3) (il più importante) La capacità di ottenere qualcosa fatto tramite un'altra persona.",
  keywords: ["eseguire", "meglio", "relazioni", "aiutarle", "doveri", "tramite un'altra persona", "ottenere"],
  explain: "I tre attributi del dirigente (p.4 del manuale). Il terzo – ottenere qualcosa tramite un'altra persona – è indicato come il più importante."
},
{
  id: 24, module: "ruoli", type: "mc", difficulty: "media",
  q: "Qual è, secondo il manuale, il terzo e PIÙ IMPORTANTE attributo del dirigente?",
  options: [
    "Saper eseguire i lavori meglio dei collaboratori",
    "Avere eccellenti relazioni con le persone",
    "La capacità di ottenere qualcosa fatto tramite un'altra persona",
    "Saper redigere relazioni dettagliate"
  ],
  answer: 2,
  explain: "Il terzo attributo, definito «anche il più importante», è «la capacità di ottenere qualcosa fatto tramite un'altra persona»."
},
{
  id: 25, module: "ruoli", type: "tf", difficulty: "media",
  q: "Vero o Falso: dopo l'allenamento è l'allenatore a dare il pass dell'esercizio allo studente.",
  answer: false,
  explain: "Slide Training: «L'ALLENATORE NON DA IL PASS». Dopo l'allenamento l'allenatore chiama il Supervisore, che fa la verifica finale ed è lui a dare il pass. L'allenatore non dirà mai «secondo me va bene»."
},
{
  id: 26, module: "ruoli", type: "tf", difficulty: "media",
  q: "Vero o Falso: per il Supervisore tutti coloro che sono dentro la sala pratica – inclusi gli allenatori – sono studenti.",
  answer: true,
  explain: "Procedura punto 8: «Per il supervisore tutti coloro i quali sono all'interno della sala pratica – inclusi gli allenatori – sono studenti». In casi eccezionali può assegnare momentaneamente la responsabilità della sala a un allenatore esperto."
},
{
  id: 27, module: "ruoli", type: "mc", difficulty: "media",
  q: "Di chi è la responsabilità delle persone presenti in sala pratica?",
  options: [
    "Solo dei clienti",
    "Solo degli allenatori",
    "Del Supervisore, che ha la responsabilità di tutte le persone presenti (sia clienti che allenatori)",
    "Del DT che resta fuori dalla sala"
  ],
  answer: 2,
  explain: "«Il Supervisore ha la responsabilità di tutte le persone presenti in sala pratica, quindi sia clienti che allenatori»."
},

/* ============== MODULO 3 - GLOSSARIO ============== */
{
  id: 28, module: "glossario", type: "mc", difficulty: "base",
  q: "Cosa si intende per BOTTONE?",
  options: [
    "Un comando di interruzione dell'esercizio",
    "Un qualcosa, una parola, una frase, un soggetto o un'area che suscita una reazione nell'individuo",
    "Il momento finale di un esercizio",
    "Un riconoscimento dato dall'allenatore"
  ],
  answer: 1,
  explain: "Glossario: BOTTONE = «un qualcosa, una parola, una frase, un soggetto oppure un'area che suscita una reazione nell'individuo»."
},
{
  id: 29, module: "glossario", type: "mc", difficulty: "media",
  q: "Cos'è il CICLO DI AZIONE?",
  options: [
    "La sequenza attraversata da un'azione in cui viene cominciata, continuata finché è necessario e terminata come prestabilito",
    "Il tempo che intercorre tra domanda e risposta",
    "Un esercizio ripetuto più volte",
    "L'insieme delle 4 aree della vita"
  ],
  answer: 0,
  explain: "Glossario: CICLO DI AZIONE = sequenza in cui un'azione viene cominciata, continuata finché necessario e terminata come prestabilito."
},
{
  id: 30, module: "glossario", type: "mc", difficulty: "base",
  q: "Come viene definita la COMUNICAZIONE nel glossario?",
  options: [
    "Un monologo persuasivo",
    "Uno scambio di idee fra due persone attraverso lo spazio",
    "L'invio di un comando verbale",
    "La capacità di ascoltare in silenzio"
  ],
  answer: 1,
  explain: "Glossario: COMUNICAZIONE = «uno scambio di idee fra due persone attraverso lo spazio»."
},
{
  id: 31, module: "glossario", type: "mc", difficulty: "media",
  q: "Qual è l'anatomia del CONTROLLO secondo il glossario?",
  options: [
    "Osservare, giudicare, decidere",
    "Iniziare, cambiare e fermare. Controllo è cambiamento prevedibile",
    "Comandare, obbedire, verificare",
    "Ascoltare, comprendere, gestire"
  ],
  answer: 1,
  explain: "Glossario: CONTROLLO = iniziare, cambiare e fermare. «Controllo è cambiamento prevedibile»."
},
{
  id: 32, module: "glossario", type: "mc", difficulty: "base",
  q: "Cos'è la DUPLICAZIONE?",
  options: [
    "Ripetere l'esercizio due volte",
    "L'atto di riprodurre qualcosa con esattezza",
    "Avere due allenatori contemporaneamente",
    "Sintetizzare una comunicazione"
  ],
  answer: 1,
  explain: "Glossario: DUPLICAZIONE = «atto di riprodurre qualcosa con esattezza»."
},
{
  id: 33, module: "glossario", type: "mc", difficulty: "media",
  q: "Nel glossario, il FEELING è sinonimo di:",
  options: ["Sintonia", "Affinità", "Comunicazione", "Riconoscimento"],
  answer: 1,
  explain: "Glossario: FEELING = grado di armonia tra le persone. «Feeling è affinità (dal latino affinis = confinante)». È quanto una persona ti piace / quanto vorresti assomigliarle / quanto sei disposto a metterti nei suoi panni."
},
{
  id: 34, module: "glossario", type: "mc", difficulty: "media",
  q: "Cos'è il GRADIENTE?",
  options: [
    "Un approccio graduale, passo dopo passo, dove ogni passo è facilmente raggiungibile",
    "Il livello emotivo di residenza di una persona",
    "Il punteggio finale dell'esercizio",
    "La distanza tra studente e allenatore"
  ],
  answer: 0,
  explain: "Glossario: GRADIENTE = approccio graduale che si sviluppa passo dopo passo, livello dopo livello, dove ogni passo è facilmente raggiungibile, rendendo possibile imparare attività difficili con relativa facilità."
},
{
  id: 35, module: "glossario", type: "mc", difficulty: "media",
  q: "Come viene definita l'INTENZIONE nel glossario?",
  options: [
    "L'espressione verbale di un comando",
    "Qualcosa che qualcuno desidera fare; è il fattore del comando più di qualsiasi altra cosa; è l'onda portante che conduce con sé l'espressione verbale",
    "Un riconoscimento dato con tono alto",
    "La capacità di restare immobili"
  ],
  answer: 1,
  explain: "Glossario: INTENZIONE = qualcosa che si desidera fare; «è il fattore del comando più di qualsiasi altra cosa… L'espressione verbale non è intenzione. L'intenzione è l'onda portante che conduce con sé l'espressione verbale»."
},
{
  id: 36, module: "glossario", type: "mc", difficulty: "alta",
  q: "Cosa si intende per INTENZIONE PURA?",
  options: [
    "Dare il comando e sapere che verrà eseguito a dispetto di qualsiasi apparenza contraria; postulare positivamente; controllo totale",
    "Un comando dato a voce molto alta",
    "L'intenzione espressa solo a parole",
    "Il desiderio di interrompere un'azione"
  ],
  answer: 0,
  explain: "Glossario: INTENZIONE PURA = «dare il comando e sapere che verrà eseguito a dispetto di qualsiasi apparenza contraria. Significa postulare positivamente»; un postulato positivo che non aspetta alcun contro pensiero. Vale a dire controllo totale."
},
{
  id: 37, module: "glossario", type: "mc", difficulty: "alta",
  q: "Cos'è un POSTULATO?",
  options: [
    "Una verità auto-creata, una considerazione generata da se stessi; un pensiero autodeterminato che inizia, cambia o ferma sforzi; in realtà è una previsione",
    "Un dato imposto dall'esterno",
    "Una domanda ripetuta più volte",
    "Un'emozione bassa della scala dei toni"
  ],
  answer: 0,
  explain: "Glossario: POSTULATO = «una verità auto-creata… una considerazione generata da se stessi… quel pensiero autodeterminato che inizia, cambia o ferma sforzi passati, presenti o futuri. È in realtà una previsione»."
},
{
  id: 38, module: "glossario", type: "mc", difficulty: "media",
  q: "Nel contesto degli esercizi, cosa indica il termine PROVOCATO?",
  options: [
    "Una punizione data allo studente",
    "La ricerca di azioni, parole, frasi, manierismi o argomenti che durante l'esercizio inducono lo studente a distrarsi/reagire nei confronti dell'allenatore",
    "Il riconoscimento finale",
    "Un commento neutro sull'ambiente"
  ],
  answer: 1,
  explain: "Glossario: PROVOCATO = ricerca di quelle azioni/parole/frasi/manierismi o argomenti che inducono lo studente a distrarsi, reagendo verso l'allenatore. Viene fatto dall'allenatore in alcuni specifici esercizi."
},
{
  id: 39, module: "glossario", type: "mc", difficulty: "base",
  q: "Cos'è un RICONOSCIMENTO?",
  options: [
    "Una domanda di approfondimento",
    "Qualcosa detto o fatto al fine di informare qualcun altro che si è notato, compreso e ricevuto ciò che ha detto oppure fatto",
    "Un comando di interruzione",
    "Un complimento esagerato"
  ],
  answer: 1,
  explain: "Glossario: RICONOSCIMENTO = «qualcosa detto o fatto al fine d'informare qualcun altro che si è notato, compreso e ricevuto ciò che costui ha detto oppure ha fatto»."
},
{
  id: 40, module: "glossario", type: "mc", difficulty: "media",
  q: "Cos'è il RITARDO DI COMUNICAZIONE?",
  options: [
    "Il tempo perso per spiegare un esercizio",
    "Il lasso di tempo che intercorre fra il porre la domanda e la risposta a quell'esatta domanda, data dalla persona a cui era stata posta",
    "La pausa tra un esercizio e l'altro",
    "Il ritardo dello studente in sala"
  ],
  answer: 1,
  explain: "Glossario: RITARDO DI COMUNICAZIONE = il lasso di tempo tra il porre la domanda e la risposta a quell'esatta domanda."
},
{
  id: 41, module: "glossario", type: "mc", difficulty: "media",
  q: "Come viene definita la SINTONIA?",
  options: [
    "Il grado relativo di accordo presente tra due o più persone; quanto si vedono le cose nello stesso modo / si condivide una realtà comune",
    "L'affinità affettiva tra studente e allenatore",
    "Il tono di voce usato nell'esercizio",
    "La capacità di stare immobili"
  ],
  answer: 0,
  explain: "Glossario: SINTONIA = grado relativo di accordo tra persone; accordo, realtà comune e sintonia sono sinonimi ai fini della comunicazione."
},
{
  id: 42, module: "glossario", type: "mc", difficulty: "media",
  q: "Cosa significa STARE DI FRONTE?",
  options: [
    "Sedersi esattamente davanti all'allenatore",
    "Fronteggiare senza scansare o ritrarsi; essere lì a proprio agio e percepire",
    "Guardare un punto fisso sul muro",
    "Mantenere il silenzio"
  ],
  answer: 1,
  explain: "Glossario: STARE DI FRONTE = «fronteggiare senza scansare o ritrarsi. L'abilità di stare di fronte consiste nella capacità di essere lì a proprio agio e di percepire»."
},
{
  id: 43, module: "glossario", type: "mc", difficulty: "media",
  q: "Cos'è un TERMINALE?",
  options: [
    "Il momento finale dell'esercizio",
    "Una persona, punto o posizione che invia, riceve o trasmette una comunicazione",
    "Il punteggio di passaggio",
    "Un dato stabile del materiale"
  ],
  answer: 1,
  explain: "Glossario: TERMINALE = «una persona, punto o posizione che invia, riceve o trasmette una comunicazione»."
},
{
  id: 44, module: "glossario", type: "mc", difficulty: "alta",
  q: "Cos'è l'UNITÀ DI TEMPO secondo il glossario?",
  options: [
    "La durata standard di un esercizio (es. 30 minuti)",
    "Una comunicazione che non viene ripetuta in base all'ultima volta che è stata fatta: deve essere nuova, fresca, comunicata nel presente, come se fosse la prima volta",
    "La pausa breve dopo il 'Fine'",
    "Il numero di cicli completati in un'ora"
  ],
  answer: 1,
  explain: "Glossario: UNITÀ DI TEMPO = comunicazione nuova e fresca, comunicata nel presente come se fosse la prima volta (non una ripetizione automatica)."
},
{
  id: 45, module: "glossario", type: "match", difficulty: "alta",
  q: "Abbina ogni termine del glossario alla sua definizione.",
  pairs: [
    { left: "Feeling", right: "Grado di armonia/affinità tra le persone" },
    { left: "Controllo", right: "Iniziare, cambiare e fermare (cambiamento prevedibile)" },
    { left: "Duplicazione", right: "Riprodurre qualcosa con esattezza" },
    { left: "Terminale", right: "Persona/punto che invia, riceve o trasmette comunicazione" },
    { left: "Bottone", right: "Qualcosa che suscita una reazione nell'individuo" }
  ],
  explain: "Definizioni dal Glossario del manuale (pp. 7-8)."
},
{
  id: 46, module: "glossario", type: "mc", difficulty: "alta",
  q: "Qual è la differenza tra un COMMENTO e una CONDIZIONE (emotiva)?",
  options: [
    "Sono sinonimi",
    "Il commento è un'affermazione diretta all'allenatore/stanza che NON riguarda idee, reazioni o difficoltà di chi la esprime; la condizione emotiva invece sì (e va gestita)",
    "Il commento va sempre gestito, la condizione no",
    "La condizione riguarda solo l'ambiente fisico"
  ],
  answer: 1,
  explain: "Glossario: COMMENTO = affermazione/considerazione diretta solo all'allenatore o alla stanza; si differenzia da una condizione emotiva perché non riguarda idee, reazioni o difficoltà di chi la esprime. Il commento NON va gestito; la condizione emotiva non ottimale SÌ (Esercizio 11)."
},
{
  id: 47, module: "glossario", type: "mc", difficulty: "media",
  q: "Cos'è il TEMPO PRESENTE?",
  options: [
    "Il tempo che si svolge adesso e che diventa rapidamente passato con la stessa rapidità con cui lo si osserva; l'ambiente che esiste al momento",
    "Il futuro prossimo dell'azienda",
    "La durata totale del corso",
    "Il ricordo di un episodio specifico"
  ],
  answer: 0,
  explain: "Glossario: TEMPO PRESENTE = il tempo che si svolge adesso e diventa rapidamente passato; termine usato per l'ambiente che esiste al momento."
},
{
  id: 48, module: "glossario", type: "mc", difficulty: "media",
  q: "Cos'è una 'grande vittoria stabile' negli esercizi di allenamento?",
  options: [
    "Aver completato tutti i 13 esercizi in un giorno",
    "Quando lo studente ha raggiunto il punto in cui può eseguire l'esercizio e la sua abilità rimane stabile: una vittoria significativa e durevole",
    "Aver ricevuto molti riconoscimenti",
    "Aver superato l'esame finale a tempo"
  ],
  answer: 1,
  explain: "Glossario: VITTORIA / grande vittoria stabile = quando lo studente può eseguire l'esercizio e la sua abilità rimane stabile (vittoria significativa e durevole)."
},

/* ============== MODULO 4 - PROCEDURA DI GESTIONE SALA ============== */
{
  id: 49, module: "procedura", type: "open", difficulty: "media",
  q: "Quali sono i due prerequisiti essenziali per poter svolgere il ruolo (senza i quali avrai difficoltà a dirigere e dubbi sulla chiusura degli esercizi)?",
  model: "a) Aver superato tu stesso gli esercizi che supervisioni; b) Essere un bravo provocatore.",
  keywords: ["superato", "esercizi", "bravo provocatore"],
  explain: "Principi base del Supervisore (p.9): «a) aver superato tu gli esercizi che supervisioni; b) essere un bravo provocatore»."
},
{
  id: 50, module: "procedura", type: "mc", difficulty: "alta",
  q: "Di cosa deve essere dotata la sala pratica, secondo il manuale?",
  options: [
    "Solo di sedie e di un proiettore",
    "Almeno un dizionario, almeno una copia del Manuale di Comunicazione e il foglio verifica, copie di Pinocchio adeguate, illuminazione e climatizzazione funzionanti, sedie senza braccioli",
    "Computer per ogni studente",
    "Una lavagna e materiale cartaceo per gli appunti personali"
  ],
  answer: 1,
  explain: "Dotazioni sala (p.9): almeno un dizionario; almeno una copia del Manuale di Comunicazione + foglio verifica; copie di Pinocchio in numero adeguato; illuminazione e climatizzazione funzionanti; sedie senza braccioli, non attaccate al muro, distanti almeno 50 cm."
},
{
  id: 51, module: "procedura", type: "tf", difficulty: "media",
  q: "Vero o Falso: le sedie della sala pratica devono essere senza braccioli, non attaccate al muro e distanti almeno 50 centimetri dal muro (sia di fianco sia di schiena).",
  answer: true,
  explain: "Dotazioni sala (p.9)."
},
{
  id: 52, module: "procedura", type: "tf", difficulty: "base",
  q: "Vero o Falso: il Supervisore deve essere il primo ad arrivare in sala pratica.",
  answer: true,
  explain: "Procedura di gestione, punto 2: «Il supervisore DEVE essere il primo ad arrivare in sala pratica»."
},
{
  id: 53, module: "procedura", type: "mc", difficulty: "base",
  q: "Quali comandi si utilizzano per dirigere lo studente durante gli esercizi?",
  options: ["INIZIO, PAUSA, STOP", "VIA, ERRORE, FINE", "PARTI, RIPETI, BASTA", "APRI, CAMBIA, CHIUDI"],
  answer: 1,
  explain: "Procedura punto 14 e slide Policy: si usa sempre il sistema VIA – ERRORE – FINE."
},
{
  id: 54, module: "procedura", type: "tf", difficulty: "base",
  q: "Vero o Falso: gli argomenti personali trattati con il cliente durante la pratica (soprattutto in 'Comunicare da leader provocato') non devono uscire dalla sala pratica.",
  answer: true,
  explain: "Procedura punto 15 e slide Policy: gli argomenti PERSONALI non devono uscire dalla sala."
},
{
  id: 55, module: "procedura", type: "tf", difficulty: "media",
  q: "Vero o Falso: dopo il comando 'Fine', si concede una pausa lunga e si fa coaching con lo studente.",
  answer: false,
  explain: "Procedura punto 17: «Non si fa coaching, la pausa dopo il \"Fine\" è breve. Qui ci si allena»."
},
{
  id: 56, module: "procedura", type: "tf", difficulty: "base",
  q: "Vero o Falso: il cliente deve uscire dalla sala pratica con un tono più alto di come è entrato.",
  answer: true,
  explain: "Procedura punto 18. È uno dei principi cardine: l'esercizio continua finché lo studente non è su di tono."
},
{
  id: 57, module: "procedura", type: "tf", difficulty: "media",
  q: "Vero o Falso: il Supervisore/Allenatore deve chiedere sempre lo scopo dell'esercizio che lo studente si accinge a svolgere.",
  answer: true,
  explain: "Procedura punto 20 e slide ('Chiedi lo scopo dell'esercizio'). Se lo studente non sa lo scopo, torna in aula a ristudiare l'articolo."
},
{
  id: 58, module: "procedura", type: "mc", difficulty: "alta",
  q: "Chi accompagna in sala pratica lo studente che ha superato la verifica e come si comporta?",
  options: [
    "Lo studente entra da solo e sceglie l'allenatore",
    "La persona che gli ha fatto la verifica in sala studio: entra in silenzio, si ferma sulla porta, attende che il supervisore termini e gli dice quale esercizio deve fare lo studente; sarà il supervisore a decidere l'allenatore",
    "L'allenatore più vicino alla porta",
    "Il DT, che assegna direttamente l'esercizio e l'allenatore"
  ],
  answer: 1,
  explain: "Procedura punto 6: accompagna chi ha fatto la verifica in sala studio; entra in silenzio, si ferma sulla porta, attende il supervisore e indica quale esercizio. Solo il supervisore decide l'allenatore, chiedendone la disponibilità al DT."
},
{
  id: 59, module: "procedura", type: "mc", difficulty: "media",
  q: "Per ogni percorso di Comunicazione terminato, cosa fa il Supervisore riguardo all'attestato?",
  options: [
    "Lo stampa e lo consegna lui stesso senza avvisare nessuno",
    "Invia una comunicazione WhatsApp alla Responsabile dell'organizzazione MBS per la stampa dell'attestato e, dopo la stampa, firma l'attestato",
    "Delega l'allenatore a gestire l'attestato",
    "Non è coinvolto negli attestati"
  ],
  answer: 1,
  explain: "Procedura punto 13: il Supervisore invia comunicazione WhatsApp alla Responsabile org MBS per la stampa; dopo la stampa firma l'attestato."
},
{
  id: 60, module: "procedura", type: "mc", difficulty: "media",
  q: "Quante sessioni dura il percorso 'Comunicare da Leader' in MBS dall'inizio degli esercizi?",
  options: ["2 sessioni", "3 sessioni", "4 sessioni", "5 sessioni"],
  answer: 2,
  explain: "Nota sul percorso: «Il percorso di COMUNICARE DA LEADER in MBS ha la durata di 4 sessioni dall'inizio degli esercizi». Oltre tali sessioni, le giornate ulteriori sono a carico di OSM."
},
{
  id: 61, module: "procedura", type: "mc", difficulty: "media",
  q: "Cosa deve avere a disposizione il Supervisore riguardo agli studenti che parteciperanno alla Sala Pratica del percorso comunicazione?",
  options: [
    "Solo i nomi",
    "Gli i-profile degli studenti, da farsi inviare dal project dell'MBS o dall'area Organizzazione",
    "Il curriculum aziendale completo",
    "Le registrazioni delle sessioni precedenti"
  ],
  answer: 1,
  explain: "Procedura punto 1: il supervisore deve avere gli i-profile, farseli inviare dal project dell'MBS o dall'area Organizzazione."
},
{
  id: 62, module: "procedura", type: "mc", difficulty: "media",
  q: "Cosa deve verificare il Supervisore riguardo all'abbigliamento degli allenatori?",
  options: [
    "Nulla, l'abbigliamento è libero",
    "Che siano vestiti in modo opportuno (no minigonne/scollature/trasparenze eccessive; per l'uomo fortemente indicato abito e camicia), curando anche alito/odore: l'MBS è un ambiente elitario e professionale",
    "Solo che indossino il badge",
    "Solo le scarpe"
  ],
  answer: 1,
  explain: "Procedura punti 3-4: dress code professionale; cura di alito/odore all'inizio, durante le pause e dopo il pranzo. Il consulente deve indicare un dress code adeguato anche al cliente."
},
{
  id: 63, module: "procedura", type: "mc", difficulty: "alta",
  q: "Secondo la 'Procedura Supervisore' (slide), cosa fa il Supervisore la mattina dell'MBS un'ora prima?",
  options: [
    "Una riunione con i clienti",
    "Una riunione con gli allenatori per verificare il loro T.E. (tono emotivo) e fornire eventuali informazioni",
    "La stampa degli attestati",
    "Una sessione di esercizi da solo"
  ],
  answer: 1,
  explain: "Slide Procedura Supervisore: «Il mattino dell'MBS fa una riunione (un'ora prima) con gli allenatori per: 1) verificare il loro T.E. 2) fornire informazioni eventuali»."
},
{
  id: 64, module: "procedura", type: "mc", difficulty: "alta",
  q: "Cosa devono fare gli allenatori con le relazioni sugli allenamenti e cosa ne fa il Supervisore?",
  options: [
    "Le relazioni sono facoltative",
    "Gli allenatori consegnano le relazioni (entro le 11:00 del giorno dopo); il Supervisore le assembla, controlla dettagliatamente i contenuti e invia il file al PM",
    "Le relazioni vanno inviate direttamente al cliente",
    "Il Supervisore le distrugge dopo la lettura"
  ],
  answer: 1,
  explain: "Slide Procedura Supervisore: gli allenatori prendono appunti durante le 2 giornate e consegnano le relazioni (entro le 11:00); il Supervisore le assembla, controlla i contenuti e invia il file al PM."
},
{
  id: 65, module: "procedura", type: "open", difficulty: "alta",
  q: "Cosa deve contenere il modello di relazione che gli allenatori compilano sull'allenamento?",
  model: "Nome della persona allenata; manuale di studio; com'è andato il processo; quando applicherà / eventuali accordi; eventuali problematiche emerse; come va via dalla sala.",
  keywords: ["nome", "manuale", "processo", "applicherà", "accordi", "problematiche", "va via"],
  explain: "Slide 'ESEMPIO MODELLO RELAZIONE': nome persona allenata, manuale di studio, com'è andato il processo, quando applicherà/accordi, eventuali problematiche, come va via dalla sala."
},

/* ============== MODULO 5 - ALLENARE / GUIDARE LO STUDENTE ============== */
{
  id: 66, module: "allenare", type: "open", difficulty: "media",
  q: "Quali sono i quattro dati essenziali (principi) per allenare al meglio descritti nel manuale?",
  model: "1) Allenate con uno scopo. 2) Allenate con realtà. 3) Allenate con intenzione. 4) Nell'allenamento occupatevi solo di una cosa alla volta.",
  keywords: ["scopo", "realtà", "intenzione", "una cosa alla volta"],
  explain: "«Come guidare lo studente durante gli esercizi pratici» (pp.13-14): allenare con scopo, con realtà, con intenzione e una cosa alla volta."
},
{
  id: 67, module: "allenare", type: "mc", difficulty: "media",
  q: "Cosa significa 'Allenare con uno scopo'?",
  options: [
    "Allenare solo gli studenti motivati",
    "Porsi come obiettivo che lo studente compia l'esercizio correttamente e lavorare con determinazione a quel risultato; non correggere mai senza ragione o senza uno scopo",
    "Avere uno scopo aziendale per la giornata",
    "Allenare finché finisce il tempo"
  ],
  answer: 1,
  explain: "Allenare con scopo: obiettivo che lo studente compia l'esercizio correttamente; ogni correzione deve avere una ragione e tenere a mente il traguardo di farlo svolgere al meglio."
},
{
  id: 68, module: "allenare", type: "tf", difficulty: "media",
  q: "Vero o Falso: nell'allenamento ci si deve occupare di una sola cosa alla volta, mai due contemporaneamente, e si passa al passo successivo solo quando lo studente esegue correttamente quello su cui lo si sta allenando.",
  answer: true,
  explain: "Quarto principio dell'allenare: una cosa alla volta. Esempio in 'Comunicare a distanza': prima la voce bassa, poi il parlare male, poi l'emozione, poi l'intenzione, unendo via via i punti già superati."
},
{
  id: 69, module: "allenare", type: "tf", difficulty: "base",
  q: "Vero o Falso: oltre a correggere gli sbagli, bisogna anche informare lo studente quando sta facendo l'esercizio nel modo corretto e congratularsi per le cose giuste.",
  answer: true,
  explain: "Punto a) di 'Da tenere a mente': la maggior parte delle persone dimentica di dire allo studente quando fa bene. Bisogna anche congratularsi per le cose giuste."
},
{
  id: 70, module: "allenare", type: "mc", difficulty: "alta",
  q: "Perché bisogna bocciare in modo deciso qualsiasi forma di auto-allenamento / auto-correzione?",
  options: [
    "Perché fa perdere tempo all'allenatore",
    "Perché la persona tenderà a introvertirsi (guardare all'interno), concentrandosi troppo su come lo fa anziché farlo e basta",
    "Perché non è prevista dal regolamento OSM",
    "Perché lo studente potrebbe superare l'allenatore"
  ],
  answer: 1,
  explain: "Punto b): bocciare l'auto-allenamento/auto-correzione perché la persona si introverte, concentrandosi sul 'come' invece di eseguire. È l'allenatore che corregge."
},
{
  id: 71, module: "allenare", type: "tf", difficulty: "media",
  q: "Vero o Falso: per le correzioni che richiedono una spiegazione, bisogna prendere il testo dell'esercizio e far leggere direttamente allo studente la parte che spiega il dato corretto, senza fare i professori né dare interpretazioni personali.",
  answer: true,
  explain: "Punto c): «Non fate i professori… fatela leggere nuovamente. Non esistono interpretazioni personali degli esercizi». Confermato anche dalle slide ('non ci sono interpretazioni degli esercizi, ci sono gli esercizi')."
},
{
  id: 72, module: "allenare", type: "tf", difficulty: "media",
  q: "Vero o Falso: tra un 'Fine' per errore e il nuovo 'Via' deve passare pochissimo tempo, per non interrompere il flusso di lavorazione e non 'montarci su un caso'.",
  answer: true,
  explain: "Punto e): se per ogni correzione si dedica troppo tempo, il corso si allunga e la persona tende ad abbandonare. Tra 'Fine' e 'Via' far passare pochissimo tempo."
},
{
  id: 73, module: "allenare", type: "mc", difficulty: "alta",
  q: "Se una persona impiega troppo tempo a passare un esercizio (mediamente 2-3 ore) e inizia a essere insofferente, cosa conviene fare (punto h)?",
  options: [
    "Interrompere il corso",
    "Darle una vittoria: farle fare tutti gli esercizi per circa 20 minuti ottenendo micro-miglioramenti, poi farle fare altri giri aumentando il tempo dedicato",
    "Saltare quell'esercizio definitivamente",
    "Cambiare completamente percorso"
  ],
  answer: 1,
  explain: "Punto h): dare una vittoria; ~20 min per ciascun esercizio con micro-miglioramenti, poi altri giri aumentando il tempo, così la persona vede che avanza e collabora di più. (2-3 ore non è un dato ferreo.)"
},
{
  id: 74, module: "allenare", type: "mc", difficulty: "alta",
  q: "Se una persona si arrabbia o ha dei malori durante gli esercizi, cosa prevede il manuale (punto i)?",
  options: [
    "Farle subito prendere un medicinale",
    "Fare quanto descritto nell'Esercizio 11: comprendere il turbamento, dare riconoscimento e riportare la persona sul suo ciclo di comunicazione; NON far prendere subito medicinali (spesso i fenomeni fisici si annullano con qualche minuto di allenamento)",
    "Sospendere immediatamente la giornata",
    "Ignorare e proseguire"
  ],
  answer: 1,
  explain: "Punto i): gestire come da Esercizio 11. In nessun caso far prendere subito medicinali; se però la persona sta proprio male, falle prendere ciò che deve e chiudi fissando un nuovo incontro."
},
{
  id: 75, module: "allenare", type: "mc", difficulty: "alta",
  q: "Se la persona scoppia a ridere senza motivo o si innervosisce molto e non riesce a fare l'esercizio (usa la forza), quale articolo si può far studiare (punto j)?",
  options: [
    "Il Codice del Supervisore",
    "'Ostacoli al confronto', che aiuta a capire perché non riesce a stare di fronte (vedi Rimedio Difficoltà nell'Affrontare)",
    "Il glossario completo",
    "La piramide di vendita"
  ],
  answer: 1,
  explain: "Punto j): far studiare l'articolo 'Ostacoli al confronto' (allegato Rimedio Difficoltà nell'Affrontare)."
},
{
  id: 76, module: "allenare", type: "mc", difficulty: "alta",
  q: "Se, dopo aver studiato 'Ostacoli al confronto', la persona sembra ancora 'di marmo' e non reagisce al provocato, cosa si fa (punto k)?",
  options: [
    "Si interrompe il percorso",
    "Le si fanno fare tutti gli esercizi fino all'Esercizio 11 (comunicando su un buon livello emotivo) e lì la si 'spacca' mostrandole che usa dei sistemi per stare di fronte e che deve alzarsi sulla scala emotiva; poi le si fanno riprendere gli esercizi",
    "Le si fa ripetere solo l'esercizio 1",
    "Si cambia allenatore ogni 5 minuti"
  ],
  answer: 1,
  explain: "Punto k): farle fare gli esercizi fino all'11 e mostrarle che usa sistemi per stare di fronte; portarla ad alzarsi sulla scala emotiva, poi riprendere gli esercizi."
},
{
  id: 77, module: "allenare", type: "mc", difficulty: "alta",
  q: "Per i casi che hanno fatto uso di sostanze stupefacenti o farmaci importanti, qual è il consiglio (punto l)?",
  options: [
    "Evitare del tutto gli esercizi",
    "Approcciare gli esercizi in maniera graduale (~5 minuti per esercizio, aumentando il tempo ad ogni giro), ripetere gli esercizi più volte nell'anno con richiami, e far fare anche gli esercizi di duplicazione",
    "Fare solo l'esercizio 12",
    "Allenare per 3 ore consecutive"
  ],
  answer: 1,
  explain: "Punto l): approccio graduale (5 min, poi aumento), richiami nel corso dell'anno per massimizzare l'apprendimento; per questi casi far fare anche gli esercizi di duplicazione."
},
{
  id: 78, module: "allenare", type: "mc", difficulty: "alta",
  q: "Per i casi con autodisciplina bassa, come vanno allenati (punto m)?",
  options: [
    "In modo morbido e con pause frequenti",
    "In modo duro: allenarli fino in fondo sui vari esercizi e far ripetere ripetutamente i primi 2 esercizi (i più difficili per loro), standogli addosso",
    "Solo con esercizi teorici",
    "Saltando i primi due esercizi"
  ],
  answer: 1,
  explain: "Punto m): oltre al rimedio autodisciplina, allenare in modo duro fino in fondo, facendo ripetere i primi 2 esercizi; 'stalle addosso e falle fare bene le esercitazioni'."
},
{
  id: 79, module: "allenare", type: "tf", difficulty: "media",
  q: "Vero o Falso: con uno studente va messo un allenatore della sua stessa caratura o superiore, perché uno meno in gamba renderebbe l'esercitazione inutile o addirittura peggiorativa.",
  answer: true,
  explain: "Punto g): se lo studente non progredisce per colpa di un allenatore svogliato, far allenare bene o sostituirlo; metti sempre un allenatore di pari caratura o superiore."
},
{
  id: 80, module: "allenare", type: "open", difficulty: "media",
  q: "Quali sono i passi per gestire/osservare la persona che arriva in sala pratica e capire come allenarla?",
  model: "1) Parla con lei (capire di cosa ha bisogno); 2) Avere dati dal consulente/responsabile d'area sulle sue difficoltà; 3) Coinvolgere il cliente facendoti spiegare cosa fa e le difficoltà; 4) Essere reale (provocati realistici sulla sua mansione); 5) Guarda la persona e il muro/oggetti dietro per vedere se si muove; 6) Correggi spesso con micro-correzioni e dai riconoscimenti.",
  keywords: ["parla", "dati", "coinvolgere", "reale", "muro", "correggi", "riconoscimenti"],
  explain: "'Come gestire la persona che arriva in sala pratica' (pp.16-17): parlare, avere dati, coinvolgere, essere reale, guardare persona+muro, correggere spesso con riconoscimenti."
},
{
  id: 81, module: "allenare", type: "mc", difficulty: "alta",
  q: "Perché il manuale suggerisce di mettere la persona con dietro un muro o degli oggetti durante i primi 2 esercizi?",
  options: [
    "Per migliorare l'acustica",
    "Perché, osservandola in maniera sfocata e guardando gli oggetti/muri dietro, salterà subito all'occhio se si muove (utile per capire se è serenamente immobile o tesa)",
    "Per impedirle di alzarsi",
    "Per ridurre le distrazioni dell'allenatore"
  ],
  answer: 1,
  explain: "Punto 5 di 'Come gestire la persona': guardare in modo sfocato la persona e gli oggetti/muri dietro fa risaltare immediatamente i movimenti."
},

/* ============== MODULO 6 - I 13 ESERCIZI ============== */
/* --- Esercizio 1 FOCUS --- */
{
  id: 82, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 1 – FOCUS. Qual è lo scopo dell'esercizio?",
  options: [
    "Imparare a respirare correttamente",
    "Imparare a controllare la propria attenzione (e in alcuni casi migliorare l'autodisciplina). Si allena il QUI ED ORA",
    "Memorizzare la scala delle emozioni",
    "Allenare la voce per arrivare a distanza"
  ],
  answer: 1,
  explain: "Focus: «imparare a controllare la propria attenzione». Allena il Qui ed Ora; può migliorare anche l'autodisciplina."
},
{
  id: 83, module: "esercizi", type: "tf", difficulty: "media",
  q: "ESERCIZIO 1 – FOCUS. Vero o Falso: è un esercizio di meditazione/rilassamento e lo studente deve concentrarsi sul respiro.",
  answer: false,
  explain: "Focus NON è meditazione né rilassamento: lo studente NON deve concentrarsi sul respiro (sarebbe un errore, perché l'attenzione andrebbe sul respiro e non sull'ambiente)."
},
{
  id: 84, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 1 – FOCUS. A livello ottimale, per quanto tempo dovrebbe riuscire a rimanere fermo con l'attenzione nel presente lo studente (da manuale)?",
  options: ["Circa 5 minuti", "Circa 15 minuti", "Circa 30 minuti", "Circa 60 minuti"],
  answer: 2,
  explain: "Da manuale, a livello ottimale circa 30 minuti. È però il supervisore, con l'accordo del cliente, a decidere se proseguire."
},
{
  id: 85, module: "esercizi", type: "mc", difficulty: "alta",
  q: "ESERCIZIO 1 – FOCUS. Se al cliente si accavallano i pensieri e ha difficoltà, cosa gli si fa fare?",
  options: [
    "15 minuti di ATTENZIONE VERSO I RUMORI: a occhi chiusi gli si fa dire i rumori che sente, per riportarlo nella stanza e nel presente",
    "Una pausa di 30 minuti",
    "L'esercizio 5 a distanza",
    "Esercizi di respirazione profonda"
  ],
  answer: 0,
  explain: "In caso di pensieri accavallati: 15 minuti di ATTENZIONE VERSO I RUMORI (occhi chiusi, dire i rumori che sente) per riportare l'attenzione sulla stanza e sul presente; poi si riprende l'esercizio."
},
{
  id: 86, module: "esercizi", type: "tf", difficulty: "media",
  q: "ESERCIZIO 1 – FOCUS. Vero o Falso: in questo esercizio è vietato stoppare il cliente con la parola 'Errore'.",
  answer: true,
  explain: "Varie ed eventuali Focus, punto 5: «è fatto divieto di stoppare il cliente con la parola \"Errore\"». Si usa 'Fine' (+ motivo) e poi di nuovo 'Via'."
},
{
  id: 87, module: "esercizi", type: "mc", difficulty: "alta",
  q: "ESERCIZIO 1 – FOCUS. Se la persona ha compulsioni (movimenti non controllati) di cui non si rende conto, come si interviene?",
  options: [
    "Si interrompe subito al primo movimento",
    "Non si interviene immediatamente; dopo almeno 10 minuti, se continua, si stoppa e gli si dice 'Errore hai mosso le mani'; gli si spiega che non se ne è reso conto e lo si rimette sull'esercizio finché non scarica le reazioni",
    "Si chiude la giornata",
    "Si passa all'esercizio successivo"
  ],
  answer: 1,
  explain: "Varie ed eventuali Focus, punto 2: non intervenire subito; dopo almeno 10 minuti se continua, 'Errore hai mosso le mani'; spiegare e rimettere sull'esercizio finché scarica."
},
{
  id: 88, module: "esercizi", type: "mc", difficulty: "alta",
  q: "ESERCIZIO 1 – FOCUS. Se lo studente dà segni di compulsioni importanti, attacchi di panico importanti o gravi difficoltà, quanto deve durare l'allenamento?",
  options: [
    "Almeno 30 minuti",
    "Massimo 5 minuti, con gradiente: si inizia con 1 minuto, poi Fine, poi di nuovo Via per 2 minuti, e così via fino a un massimo di 5",
    "Esattamente 15 minuti",
    "Finché la persona non si calma da sola"
  ],
  answer: 1,
  explain: "Varie ed eventuali Focus, punto 6: in questi casi l'allenamento dura al massimo 5 minuti, con gradiente progressivo 1', poi 2', ecc. fino a 5'."
},
{
  id: 89, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 1 – FOCUS. Qual è la posizione corretta del corpo?",
  options: [
    "Distesi a terra con occhi chiusi",
    "Schiena ben aderente allo schienale, braccia distese lungo le gambe con leggera flessione dei gomiti, mani che non si devono toccare; studente e allenatore eseguono entrambi l'esercizio",
    "In piedi a 15 metri",
    "Seduti dandosi le spalle"
  ],
  answer: 1,
  explain: "Come si svolge: schiena aderente, braccia distese con leggera flessione dei gomiti (per non stancarsi), mani che non si toccano. Anche l'allenatore esegue l'esercizio (siamo l'esempio); la persona deve avere sempre qualcuno di fronte."
},
/* --- Esercizio 2 GUARDARE --- */
{
  id: 90, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 2 – GUARDARE. Qual è lo scopo dell'esercizio?",
  options: [
    "Imparare a fissare senza sbattere mai le palpebre",
    "Allenare a stare di fronte a un altro individuo, guardarlo negli occhi e non fare nulla per giustificare la propria presenza lì; sviluppa presenza, leadership e concentrazione",
    "Imparare a leggere il linguaggio del corpo",
    "Diventare più intimidatori"
  ],
  answer: 1,
  explain: "Guardare: essere di fronte all'altro, guardarlo negli occhi senza fare nulla per giustificarsi. «Non è un esercizio per diventare uno stalker» ma sviluppa presenza, leadership e concentrazione."
},
{
  id: 91, module: "esercizi", type: "tf", difficulty: "media",
  q: "ESERCIZIO 2 – GUARDARE. Vero o Falso: anche in questo esercizio è vietato stoppare il cliente con la parola 'Errore'.",
  answer: true,
  explain: "Varie ed eventuali Guardare, punto 1: vietato l'uso di 'Errore'."
},
{
  id: 92, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 2 – GUARDARE. Sbattere gli occhi è sempre un errore?",
  options: [
    "Sì, sempre",
    "No: un individuo può sbattere gli occhi di tanto in tanto; è invece segno di disagio se continua a sbattere le ciglia di frequente",
    "Sì, salvo che lo faccia l'allenatore",
    "Solo se li chiude per più di 5 secondi"
  ],
  answer: 1,
  explain: "Guardare: sbattere le palpebre ogni tanto è normale; il continuo sbattere le ciglia indica disagio. Anche lo sguardo distante/distaccato è un modo di non stare di fronte (errore)."
},
{
  id: 93, module: "esercizi", type: "tf", difficulty: "base",
  q: "ESERCIZIO 2 – GUARDARE. Vero o Falso: ogni volta che lo studente distoglie lo sguardo dal volto dell'allenatore è un errore.",
  answer: true,
  explain: "Varie ed eventuali Guardare, punto 2. È Pass solo quando la persona non manifesta più rigidità o forza ed è lì a proprio agio."
},
/* --- Esercizio 3 GUARDARE PROVOCATO --- */
{
  id: 94, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 3 – GUARDARE PROVOCATO. Qual è lo scopo?",
  options: [
    "Costruire una persona di ghiaccio senza emozioni",
    "Costruire una persona che possa ascoltare senza farsi sviare, influenzare o turbare, a meno che non abbia deciso altrimenti (non un automa)",
    "Insegnare a difendersi verbalmente",
    "Far ridere lo studente"
  ],
  answer: 1,
  explain: "Provocato: NON un automa né una persona di ghiaccio; una persona che ascolta senza farsi sviare/turbare a meno che non lo decida. Quando ci si difende, l'attenzione passa da chi si ha di fronte a se stessi."
},
{
  id: 95, module: "esercizi", type: "mc", difficulty: "alta",
  q: "ESERCIZIO 3 – GUARDARE PROVOCATO. Se lo studente si trattiene dal ridere, cosa dice l'allenatore?",
  options: [
    "'Bravo, controllati'",
    "'Errore perché stai trattenendo' – poiché trattenersi è costruire un sistema artificiale per fronteggiare e fa perdere naturalezza; lo studente dovrebbe ridere se gli viene da ridere",
    "Nulla, è corretto trattenersi",
    "'Fine, hai vinto'"
  ],
  answer: 1,
  explain: "Provocato: trattenersi è un errore ('Errore perché stai trattenendo'). Lo studente deve ridere se gli viene; ripetendo la stessa cosa, la reazione diminuisce fino a scaricare il 'bottone'."
},
{
  id: 96, module: "esercizi", type: "tf", difficulty: "media",
  q: "ESERCIZIO 3 – GUARDARE PROVOCATO. Vero o Falso: deglutire o muoversi sulla sedia, durante questo esercizio, costituisce un errore (indica disagio).",
  answer: true,
  explain: "Provocato: deglutire indica disagio (errore); anche muoversi sulla sedia è errore."
},
{
  id: 97, module: "esercizi", type: "mc", difficulty: "alta",
  q: "ESERCIZIO 3 – GUARDARE PROVOCATO. Cosa può fare l'allenatore durante la provocazione?",
  options: [
    "Qualunque cosa, incluso toccare lo studente",
    "Qualunque cosa (battute comiche, agitarsi, fare l'arrabbiato, parlare di cose che lo preoccupano…) TRANNE toccare l'altro o alzarsi dalla sedia per andarsene",
    "Solo restare in silenzio",
    "Solo fare domande"
  ],
  answer: 1,
  explain: "Provocato: l'allenatore può dire o fare qualunque cosa tranne toccare l'altro o alzarsi dalla sedia per andarsene. Deve passare attraverso diversi toni (non monotono)."
},
{
  id: 98, module: "esercizi", type: "tf", difficulty: "media",
  q: "ESERCIZIO 3 – GUARDARE PROVOCATO. Vero o Falso: quando si intercetta il 'bottone', si deve ripetere la stessa identica frase, con la stessa identica intenzione, finché non si scarica quel bottone.",
  answer: true,
  explain: "Varie ed eventuali Provocato, punto 3: ripetere identica frase e identica intenzione fino a scaricare il bottone."
},
{
  id: 99, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 3 – GUARDARE PROVOCATO. Quale frase ripete spesso l'allenatore quando lo studente fatica a superare un bottone?",
  options: ["'Concentrati'", "'Sono solo parole'", "'Resisti'", "'Guardami fisso'"],
  answer: 1,
  explain: "Varie ed eventuali Provocato, punto 5: ripeti spesso 'Sono solo parole'."
},
{
  id: 100, module: "esercizi", type: "mc", difficulty: "alta",
  q: "ESERCIZIO 3 – GUARDARE PROVOCATO. Qual è la regola sugli argomenti sessuali?",
  options: [
    "Si usano sempre per testare lo studente",
    "È preferibile non usarli; per le clienti donne: no bottoni sul sesso da allenatore uomo; per i clienti uomini: valutare con il supervisore (in base al cliente e al rapporto) ed eventualmente confrontarsi con il consulente",
    "Sono sempre vietati senza eccezioni",
    "Si usano solo con i clienti uomini"
  ],
  answer: 1,
  explain: "Varie ed eventuali Provocato, punto 2: preferibile non usare argomenti sessuali; donne: no bottoni sessuali da allenatore uomo; uomini: valutare con il supervisore/consulente."
},
{
  id: 101, module: "esercizi", type: "tf", difficulty: "media",
  q: "ESERCIZIO 3 – GUARDARE PROVOCATO. Vero o Falso: durante l'esercizio l'allenatore deve passare attraverso diversi toni e non rendere l'esercizio monotono (solo arrabbiato, solo direttivo, solo scherzoso).",
  answer: true,
  explain: "Varie ed eventuali Provocato, punto 4: variare i toni, non essere monotoni."
},
/* --- Esercizio 4 EMOZIONE POSITIVA --- */
{
  id: 102, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 4 – COMUNICARE CON UN'EMOZIONE POSITIVA. Quale frase usa lo studente e come?",
  options: [
    "'I venditori vendono?', ripetuta a distanza",
    "'Oggi devo incontrare dei clienti', detta su ogni livello della Scala delle Emozioni finché l'allenatore non è convinto che abbia recitato bene quell'emozione",
    "Una frase tratta da Pinocchio, letta a 15 metri",
    "'Sono solo parole', detta con tono neutro"
  ],
  answer: 1,
  explain: "Esercizio 4: lo studente dice 'Oggi devo incontrare dei clienti' su ogni livello della Scala delle Emozioni. Arrivati a Entusiasmo, l'allenatore chiama il supervisore per la verifica."
},
{
  id: 103, module: "esercizi", type: "open", difficulty: "alta",
  q: "ESERCIZIO 4. Elenca, in ordine dal basso verso l'alto, i livelli della Scala delle Emozioni usati nell'esercizio.",
  model: "Apatia-Fallimento, Tristezza, Ansia, Ostilità Nascosta (Dissimulare), Risentimento, Collera, Ostilità, Noia, Logicità, Forte Interesse, Allegria, Entusiasmo.",
  keywords: ["apatia", "tristezza", "ansia", "ostilità nascosta", "risentimento", "collera", "ostilità", "noia", "logicità", "forte interesse", "allegria", "entusiasmo"],
  explain: "Scala delle Emozioni (pp.23-24): Apatia-Fallimento → Tristezza → Ansia → Ostilità Nascosta/Dissimulare → Risentimento → Collera → Ostilità → Noia → Logicità → Forte Interesse → Allegria → Entusiasmo."
},
{
  id: 104, module: "esercizi", type: "match", difficulty: "alta",
  q: "ESERCIZIO 4. Abbina ogni emozione della scala alla sua definizione.",
  pairs: [
    { left: "Apatia-Fallimento", right: "Completo ritirarsi dalla gente; 'a che serve? Tutto è perduto'" },
    { left: "Ostilità Nascosta", right: "Odio censurato/represso; cova dissapori, spesso elogia in modo finto" },
    { left: "Noia", right: "Insoddisfazione/fastidio dalla mancanza di attività e dall'ozio" },
    { left: "Logicità", right: "Razionalità; cauto e prudente, cerca precauzioni razionali" },
    { left: "Entusiasmo", right: "Incontenibile spinta ad agire dando tutto sé stesso" }
  ],
  explain: "Definizioni della Scala delle Emozioni (pp.23-24 del manuale)."
},
{
  id: 105, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 4. Su quali toni bisogna 'battere' di più con lo studente?",
  options: [
    "Su quelli che gli riescono più facili",
    "Sui toni su cui fa maggiore fatica: è lì che lo studente fa lo switch (quelli facili sono quelli che già conosce)",
    "Solo sull'Entusiasmo",
    "Solo sull'Apatia"
  ],
  answer: 1,
  explain: "Varie ed eventuali Es.4: i toni 'facili' sono quelli già conosciuti; bisogna battere su quelli più difficili. Vietato essere superficiali; portare la persona a rintracciare i toni dentro di sé."
},
{
  id: 106, module: "esercizi", type: "tf", difficulty: "base",
  q: "ESERCIZIO 4. Vero o Falso: arrivati all'emozione di Entusiasmo, l'allenatore chiama il supervisore che verifica lo studente.",
  answer: true,
  explain: "Esercizio 4, procedura finale."
},
/* --- Esercizio 5 A DISTANZA --- */
{
  id: 107, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 5 – COMUNICARE A DISTANZA. Come si svolge e qual è lo scopo?",
  options: [
    "Seduti uno di fronte all'altro; scopo è dare riconoscimenti",
    "In piedi a circa 15 metri di distanza; lo studente legge una frase di Pinocchio, la fa propria e la invia all'allenatore; scopo è allenare l'INTENZIONE perché la comunicazione arrivi dall'altra parte",
    "A 5 metri, scopo allenare il movimento delle mani",
    "Dandosi le spalle, scopo allenare la voce"
  ],
  answer: 1,
  explain: "Esercizio 5: in piedi a ~15 metri; legge da Pinocchio (omettendo 'egli disse', ecc.), fa propria la frase e la invia. Scopo: allenare l'intenzione perché la comunicazione arrivi a distanza."
},
{
  id: 108, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 5. In che ordine si allena 'una cosa per volta'?",
  options: [
    "1) Movimento 2) Intenzione",
    "1) Intenzione 2) Movimento",
    "1) Voce 2) Postura",
    "1) Naturalezza 2) Tono"
  ],
  answer: 1,
  explain: "Varie ed eventuali Es.5: si allena 1) INTENZIONE 2) MOVIMENTO. Spesso le intenzioni scemano alla fine della frase; l'intenzione deve arrivare tutta intera a 15 metri."
},
{
  id: 109, module: "esercizi", type: "tf", difficulty: "media",
  q: "ESERCIZIO 5. Vero o Falso: lo studente deve gridare per farsi sentire a 15 metri.",
  answer: false,
  explain: "Esercizio 5: lo studente NON dovrebbe gridare, ma usare un tono di voce adeguato; ciò che conta è l'intenzione (con tono emotivo positivo). Si possono usare frasi interrogative."
},
/* --- Esercizio 6 EFFICACE --- */
{
  id: 110, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 6 – COMUNICARE IN MODO EFFICACE. Come si svolge?",
  options: [
    "In piedi a 15 metri, gridando le frasi",
    "Seduti uno di fronte all'altro; lo studente legge da Pinocchio, fa sua la frase e la invia stando fermo, in modo naturale, con tono emotivo alto (minimo Forte Interesse – Allegria), senza muovere sopracciglia/corpo",
    "Camminando per la stanza",
    "Dando solo riconoscimenti"
  ],
  answer: 1,
  explain: "Esercizio 6: come il 5 ma seduti e senza distanza; frase naturale (non recitata), tono alto (min Forte Interesse–Allegria), corpo e sopracciglia fermi. Scopo: usare l'intenzione perché la comunicazione arrivi con il giusto impatto."
},
{
  id: 111, module: "esercizi", type: "mc", difficulty: "alta",
  q: "ESERCIZIO 6. Perché si chiede di tenere il corpo fermo, se nella comunicazione quotidiana ci muoviamo e gesticoliamo?",
  options: [
    "Per sembrare più seri",
    "Perché si sta allenando lo studente a comunicare solo con la sua intenzione/decisione, senza farsi aiutare dalla gestualità; una volta appresa bene l'intenzione, la gestualità sarà un ulteriore rinforzo",
    "Perché muoversi è maleducato",
    "Per non disturbare l'allenatore"
  ],
  answer: 1,
  explain: "Esercizio 6: tenere il corpo fermo serve ad allenare la sola intenzione; poi la gestualità diventerà un ausilio che rinforza la comunicazione."
},
/* --- Esercizio 7 RICONOSCIMENTI --- */
{
  id: 112, module: "esercizi", type: "tf", difficulty: "base",
  q: "ESERCIZIO 7 – USARE I RICONOSCIMENTI. Vero o Falso: un buon riconoscimento dovrebbe FERMARE la comunicazione, non farla continuare.",
  answer: true,
  explain: "Esercizio 7: un buon riconoscimento ferma la comunicazione. Es. corretto: 'Perfetto!'; scorretto: 'In che senso?' (invoglia a continuare)."
},
{
  id: 113, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 7. Quali tra questi sono esempi di Riconoscimento?",
  options: [
    "'In che senso?', 'Davvero?', 'E poi?'",
    "'Ok', 'Ho capito', 'Bene', 'Ottimo', 'Perfetto', 'Grazie', 'Va bene', 'Certo'",
    "'Spiegami meglio', 'Continua', 'Perché?'",
    "'Errore', 'Fine', 'Via'"
  ],
  answer: 1,
  explain: "Esercizio 7: esempi di riconoscimento sono Ok, Ho capito, Bene, Ottimo, Eccellente, Perfetto, Super, Fantastico, Grazie, Va bene, Certo, Certamente, ecc."
},
{
  id: 114, module: "esercizi", type: "mc", difficulty: "alta",
  q: "ESERCIZIO 7. Ascoltando 'Il mio venditore migliore è finito in ospedale', quale riconoscimento è adeguato?",
  options: [
    "'Ottimo!'",
    "'Ho capito' / 'Capisco' / 'Accidenti' / 'Ok'",
    "'Fantastico!'",
    "'Super!'"
  ],
  answer: 1,
  explain: "Esercizio 7: il riconoscimento deve essere appropriato alla frase. Per quella frase 'Ottimo' non andrebbe bene; meglio 'Ho capito', 'Capisco', 'Accidenti', 'Ok'."
},
{
  id: 115, module: "esercizi", type: "mc", difficulty: "alta",
  q: "ESERCIZIO 7. Per quali motivi si dà 'Errore' in questo esercizio?",
  options: [
    "Solo se lo studente parla troppo piano",
    "Mancanza di riconoscimento, ritardo di comunicazione, riconoscimenti inappropriati, riconoscimenti che non fermano la comunicazione e il fatto che lo studente si muova sulla sedia",
    "Solo se lo studente ride",
    "Solo per errori di pronuncia"
  ],
  answer: 1,
  explain: "Esercizio 7: 'Errore' per mancanza di riconoscimento, ritardo di comunicazione, riconoscimenti inappropriati, che non fermano la comunicazione, e per il muoversi sulla sedia. Alla ripresa l'allenatore dice 'Ripeto'."
},
{
  id: 116, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 7. Cosa dice l'Allenatore alla ripresa, dopo un 'Errore'?",
  options: ["'Via'", "'Ripeto'", "'Continua'", "'Di nuovo'"],
  answer: 1,
  explain: "Esercizio 7: dopo l'Errore, l'Allenatore rilegge la stessa frase dicendo 'Ripeto'."
},
{
  id: 117, module: "esercizi", type: "tf", difficulty: "media",
  q: "ESERCIZIO 7. Vero o Falso: in questo esercizio l'allenatore può fare domande allo studente.",
  answer: false,
  explain: "Varie ed eventuali Es.7, punto 5: «L'allenatore non può fare domande. Solo frasi affermative». L'esercizio serve a far sentire l'interlocutore compreso; lo studente comprende lo stato emotivo, non deve essere d'accordo."
},
/* --- Esercizio 8 PERSONA TURBATA --- */
{
  id: 118, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 8 – FAR CAPIRE A UNA PERSONA TURBATA CHE ABBIAMO COMPRESO IL SUO PUNTO DI VISTA. Qual è il detto di riferimento (Stephen Covey)?",
  options: [
    "'Inizia con la fine in mente'",
    "'Prima cerca di capire e poi di farti capire'",
    "'Pensa win-win'",
    "'Affila la lama'"
  ],
  answer: 1,
  explain: "Esercizio 8: «Prima cerca di capire e poi di farti capire» (Stephen Covey, 'Le 7 Regole del Successo'). Scopo: gestire una persona turbata così che la sua attenzione vada via dal turbamento."
},
{
  id: 119, module: "esercizi", type: "mc", difficulty: "alta",
  q: "ESERCIZIO 8. Come deve ripetere lo studente la condizione emotiva della persona?",
  options: [
    "Minimizzandola per calmarla",
    "Esasperandola, es. 'Quindi tu mi stai dicendo che…! Certo, ci credo che ti sia sentito così… E mi dispiace profondamente!' (l'allenatore deve sentirsi realmente compreso; se non c'è empatia la scena va riprovata)",
    "Ignorandola e cambiando argomento",
    "Ripetendola in modo neutro e sintetico"
  ],
  answer: 1,
  explain: "Varie ed eventuali Es.8, punto 3: lo studente RIPETE la condizione emotiva ESASPERANDOLA; l'allenatore deve sentirsi realmente compreso, altrimenti si riprova."
},
{
  id: 120, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 8. Quante volte e su quanti spartiti lo studente deve riuscire per ricevere il pass?",
  options: [
    "Una volta su un solo spartito",
    "Tre volte di fila su tre spartiti diversi",
    "Cinque volte sullo stesso spartito",
    "Due volte su due spartiti"
  ],
  answer: 1,
  explain: "Esercizio 8: quando lo studente lo ha fatto per tre volte di fila su tre spartiti diversi riceve il pass."
},
{
  id: 121, module: "esercizi", type: "open", difficulty: "alta",
  q: "ESERCIZIO 8. Descrivi in cosa consistono gli 'spartiti' dell'appendice e come deve comportarsi l'allenatore all'inizio.",
  model: "Sono scene reali di turbamento che SOLO l'allenatore conosce (es. lo studente avrebbe dovuto rimborsargli l'albergo; avrebbe dovuto presentargli clienti potenziali; lo ha trattato male senza dargli riconoscimenti). All'inizio, di fronte al 'Dimmi'/'Che cosa succede?', l'allenatore si limita a dire qualcosa come 'Sono turbato, cioè non è che sono tanto contento'. Starà allo studente indagare e far emergere la cosa. Quando lo studente descrive la scena meglio di quanto sappia fare l'allenatore, questi dice 'Sì, esatto, proprio così' e si passa al prossimo spartito.",
  keywords: ["solo all'allenatore", "turbato", "indagare", "far emergere", "esatto", "proprio così", "spartito"],
  explain: "Appendice Spartiti per l'Esercizio 8 (da mostrare solo all'allenatore): 3 scene reali; l'allenatore inizia vago ('Sono turbato…') e conferma 'Sì, esatto, proprio così' quando lo studente descrive la scena meglio di lui."
},
{
  id: 122, module: "esercizi", type: "tf", difficulty: "media",
  q: "ESERCIZIO 8. Vero o Falso: a partire dall'esercizio numero 4 la persona mette in campo tutti gli esercizi precedentemente fatti, e il supervisore deve farglielo comprendere e vedere.",
  answer: true,
  explain: "Varie ed eventuali Es.8 (e Es.11, Es.13), punto 1: dall'esercizio 4 in poi si cumulano tutti gli esercizi precedenti."
},
/* --- Esercizio 9 APPREZZAMENTI --- */
{
  id: 123, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 9 – DARE APPREZZAMENTI. Da quante parti è composto e qual è lo scopo?",
  options: [
    "Una sola parte; scopo allenare la voce",
    "Due parti; scopo sbloccare lo studente nell'elogiare e dare apprezzamenti a collaboratori e persone intorno a sé",
    "Tre parti; scopo memorizzare la scala dei toni",
    "Due parti; scopo imparare a correggere"
  ],
  answer: 1,
  explain: "Esercizio 9: due parti; scopo sbloccare lo studente sull'elogiare e dare apprezzamenti ('ogni apprezzamento è un seme')."
},
{
  id: 124, module: "esercizi", type: "mc", difficulty: "alta",
  q: "ESERCIZIO 9 – Parte 2. Come funziona l'esercizio delle monetine?",
  options: [
    "5 monetine nella tasca sinistra da spostare a destra entro 2 ore",
    "Il Supervisore dà 5 monetine da mettere nella tasca destra; ogni volta che lo studente elogia qualcuno (di persona, al telefono, WhatsApp/email) sposta una moneta nella tasca sinistra; deve spostarle tutte entro 6 ore",
    "10 monetine da spostare entro fine giornata",
    "3 monetine da spostare entro un'ora"
  ],
  answer: 1,
  explain: "Esercizio 9 Parte 2: 5 monetine, tasca destra → sinistra a ogni elogio, entro 6 ore mentre prosegue gli altri esercizi."
},
{
  id: 125, module: "esercizi", type: "tf", difficulty: "alta",
  q: "ESERCIZIO 9. Vero o Falso: se lo studente non termina la Parte 2 entro sei ore, il supervisore lo fa tornare sulla Parte 1 e poi gli fa riprendere da zero la Parte 2.",
  answer: true,
  explain: "Nota bene Esercizio 9: se non termina la parte b) entro 6 ore, si torna alla Parte 1 e si riparte da zero con la Parte 2."
},
{
  id: 126, module: "esercizi", type: "tf", difficulty: "media",
  q: "ESERCIZIO 9. Vero o Falso: se l'esercizio è eseguito correttamente, la persona che riceve il riconoscimento non comprenderà che era un esercizio.",
  answer: true,
  explain: "Varie ed eventuali Es.9, punto 1: se fatto bene il riconoscimento sembra naturale e la persona non capisce che era un esercizio. Non bisogna stare attaccati allo studente né pilotare il riconoscimento."
},
/* --- Esercizio 10 RIPETERE LA DOMANDA --- */
{
  id: 127, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 10 – RIPETERE LA DOMANDA. Qual è lo scopo?",
  options: [
    "Imparare a fare domande complesse",
    "Acquisire l'abilità di ottenere una risposta a una domanda anche se la persona divaga, aumentando la propria intenzione",
    "Insegnare a non rispondere",
    "Allenare la memoria"
  ],
  answer: 1,
  explain: "Esercizio 10: ottenere una risposta anche se l'interlocutore divaga, aumentando l'intenzione; il ciclo di comunicazione non deve restare in sospeso."
},
{
  id: 128, module: "esercizi", type: "mc", difficulty: "base",
  q: "ESERCIZIO 10. Quali domande tipo usa lo studente?",
  options: [
    "'Come stai?' / 'Tutto bene?'",
    "'I Venditori Vendono?' oppure 'I Ricambi Arrivano?'",
    "'Oggi devo incontrare dei clienti?'",
    "'Sono solo parole?'"
  ],
  answer: 1,
  explain: "Esercizio 10: 'I venditori vendono?' / 'I ricambi arrivano?'. Conviene costruire la domanda calata nel contesto reale dello studente (incassato, fatturato, lead, merce…)."
},
{
  id: 129, module: "esercizi", type: "mc", difficulty: "alta",
  q: "ESERCIZIO 10. Se l'allenatore prova ad alzarsi e andarsene, cosa fa lo studente?",
  options: [
    "Lo lascia andare e termina l'esercizio",
    "Lo ferma fisicamente (con dolcezza), lo fa risedere e gli ripone la domanda",
    "Alza la voce per richiamarlo",
    "Chiama il supervisore"
  ],
  answer: 1,
  explain: "Esercizio 10, punto d): lo studente ferma fisicamente l'allenatore con dolcezza, lo fa risedere e torna a porgli la domanda."
},
{
  id: 130, module: "esercizi", type: "tf", difficulty: "media",
  q: "ESERCIZIO 10. Vero o Falso: ogni volta che si ripete la domanda va trattata come un 'nuovo ciclo', come se fosse la prima volta che la si pone.",
  answer: true,
  explain: "Esercizio 10: ogni ripetizione è un nuovo ciclo a un nuovo tempo (collegato a 'unità di tempo'). Così, generalmente, le persone non si arrabbiano."
},
{
  id: 131, module: "esercizi", type: "mc", difficulty: "alta",
  q: "ESERCIZIO 10. Quali sono gli errori tipici di questo esercizio?",
  options: [
    "Parlare troppo piano e muovere le mani",
    "Calo di interesse, calo di intenzione, ripetizione automatica",
    "Dare troppi riconoscimenti",
    "Stare troppo fermi"
  ],
  answer: 1,
  explain: "Varie ed eventuali Es.10, punto 4: gli errori sono calo di interesse, calo di intenzione e ripetizione automatica."
},
{
  id: 132, module: "esercizi", type: "tf", difficulty: "alta",
  q: "ESERCIZIO 10. Vero o Falso: sostituire l'intenzione pura con la forza (es. alzare il volume della voce o irrigidirsi) è un errore.",
  answer: true,
  explain: "Varie ed eventuali Es.10, punto 5: usare la forza al posto dell'intenzione pura è un errore. Il tono emotivo alto non dipende dalla risposta ottenuta, ma dalla propria intenzione pura."
},
/* --- Esercizio 11 CONDIZIONI PERSONALI --- */
{
  id: 133, module: "esercizi", type: "open", difficulty: "alta",
  q: "ESERCIZIO 11 – RISOLVERE E GESTIRE LE CONDIZIONI PERSONALI. In quali quattro modi può reagire l'interlocutore quando poniamo una domanda?",
  model: "a) Rispondere alla domanda (diamo riconoscimento, il ciclo è concluso, si parte con un nuovo ciclo). b) Non rispondere (ripetiamo la domanda). c) Fare affermazioni che cercano di sviarci (battute, critiche, commenti sull'ambiente): ascoltiamo, diamo riconoscimento e torniamo a ripetere la domanda. d) Fare affermazioni che esprimono un disagio o una condizione personale che lo turba/interessa: mostriamo interesse, comprendiamo (chiarificando se serve), diamo riconoscimento, gestiamo il turbamento, riportiamo dolcemente sulla domanda e la ripetiamo.",
  keywords: ["rispondere", "non rispondere", "sviarci", "condizione personale", "riconoscimento", "gestire", "ripetere"],
  explain: "Esercizio 11 (pp.33-34): i 4 modi di reagire e la relativa gestione."
},
{
  id: 134, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 11. Di fronte a un turbamento o a una condizione personale, quali sono i passi che lo studente deve compiere?",
  options: [
    "Ignorare, insistere, alzare la voce",
    "Comprendere, dare riconoscimento, gestire, riportare/ripetere la domanda",
    "Riconoscere, criticare, concludere",
    "Chiarire, giudicare, consolare"
  ],
  answer: 1,
  explain: "Esercizio 11: di fronte a un turbamento → Comprendere, Dare riconoscimento, Gestire, Riportare sulla domanda (ottenere la risposta)."
},
{
  id: 135, module: "esercizi", type: "tf", difficulty: "alta",
  q: "ESERCIZIO 11. Vero o Falso: lo studente deve gestire sia i commenti sia le condizioni emotive allo stesso modo.",
  answer: false,
  explain: "Varie ed eventuali Es.11, punto 3: il commento NON va gestito; va gestita la condizione emotiva non ottimale dietro la risposta. Si gestisce con domande aperte (es. 'cosa c'è che non va?'), senza interpretare le risposte."
},
{
  id: 136, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 11. Con che tipo di domande va gestita la condizione emotiva?",
  options: [
    "Domande chiuse (sì/no)",
    "Domande aperte (es. 'cosa c'è che non va?'), senza interpretare le risposte dell'allenatore",
    "Domande retoriche",
    "Nessuna domanda"
  ],
  answer: 1,
  explain: "Varie ed eventuali Es.11, punto 3: gestire con domande aperte; non interpretare le risposte."
},
{
  id: 137, module: "esercizi", type: "tf", difficulty: "media",
  q: "ESERCIZIO 11. Vero o Falso: questo esercizio riassume tutti gli esercizi fatti fino a quel momento e richiede un'eccellente capacità di gestire la comunicazione.",
  answer: true,
  explain: "Esercizio 11: riassume tutti gli esercizi precedenti; è superato quando lo studente risolve le condizioni personali senza intoppi mantenendo un buon livello di comunicazione e tono alto."
},
/* --- Esercizio 12 SANDWICH --- */
{
  id: 138, module: "esercizi", type: "open", difficulty: "alta",
  q: "ESERCIZIO 12 – CORREGGERE UN COLLABORATORE (SANDWICH). Descrivi la struttura del sandwich.",
  model: "1) Approccia in modo positivo ed elogia per qualcosa di specifico e vero ('Bravo/a' + pausa), senza dire 'Ma'/'Però'. 2) 'Ora…' di' chiaramente la cosa che vuoi che la persona migliori, assicurandoti di ottenere un accordo (vero). 3) Chiudi dicendo che apprezzi davvero ciò che fa bene e che ti aspetti continui così. In sintesi: lato positivo → la cosa da migliorare → accordo → un altro lato positivo per concludere.",
  keywords: ["positivo", "elogia", "ma", "però", "ora", "accordo", "chiudi", "apprezz"],
  explain: "Esercizio 12 (pp.36-37): apprezzamento vero → 'Ora' (no Ma/Però) correzione chiara → ottenere l'accordo → apprezzamento finale. Possibile offrire un 'salva-faccia'."
},
{
  id: 139, module: "esercizi", type: "tf", difficulty: "media",
  q: "ESERCIZIO 12 – SANDWICH. Vero o Falso: durante il sandwich è importante NON dire 'Ma' o 'Però'.",
  answer: true,
  explain: "Esercizio 12: dopo l'elogio non dire 'Ma'/'Però'; di' 'Bravo/a', fai una pausa e poi 'Ora…' introduci la correzione."
},
{
  id: 140, module: "esercizi", type: "tf", difficulty: "media",
  q: "ESERCIZIO 12 – SANDWICH. Vero o Falso: tra la parte da correggere e la parte positiva di chiusura è fondamentale ottenere un accordo vero con la persona.",
  answer: true,
  explain: "Esercizio 12, punto 5: se non ottieni un accordo vero, la persona non modificherà la sua condotta. Insisti finché non lo ottieni."
},
{
  id: 141, module: "esercizi", type: "mc", difficulty: "alta",
  q: "ESERCIZIO 12 – SANDWICH. Cos'è il 'salva-faccia'?",
  options: [
    "Un complimento esagerato finale",
    "Qualcosa che salva la faccia dell'allenatore rispetto all'errore commesso (es. 'So che il cliente Verdi non è facile da gestire, anch'io ho le mie difficoltà con lui, però…')",
    "Un modo per evitare la correzione",
    "Un riconoscimento dato all'inizio"
  ],
  answer: 1,
  explain: "Esercizio 12: il salva-faccia è qualcosa che salva la faccia della persona riguardo all'errore/svista, pur mantenendo ferma la correzione. La persona deve andare via bene, con piena e vera fiducia di non ripetere l'errore."
},
{
  id: 142, module: "esercizi", type: "mc", difficulty: "media",
  q: "ESERCIZIO 12 – SANDWICH. Quante correzioni reali sui propri collaboratori deve identificare lo studente?",
  options: ["Una", "Tre (almeno tre o quattro situazioni)", "Cinque", "Dieci"],
  answer: 1,
  explain: "Esercizio 12, punto 6: lo studente identifica 3 correzioni reali da fare in azienda (almeno tre o quattro situazioni, di difficoltà crescente)."
},
/* --- Esercizio 13 PERSONA OSTICA --- */
{
  id: 143, module: "esercizi", type: "tf", difficulty: "media",
  q: "ESERCIZIO 13 – GESTIRE UNA PERSONA OSTICA. Vero o Falso: in questo esercizio lo studente mette in campo TUTTI gli esercizi fatti finora e l'allenatore dà errore ogni volta che non li esegue.",
  answer: true,
  explain: "Esercizio 13: lo studente usa tutti gli esercizi precedenti gestendo una persona ostica; il supervisore dà il pass solo quando il cliente riconosce e applica tutti gli esercizi."
},
{
  id: 144, module: "esercizi", type: "mc", difficulty: "alta",
  q: "ESERCIZIO 13. Come va allenato (con quale livello di realtà)?",
  options: [
    "Con scenari generici e leggeri",
    "Con grande realtà: farsi raccontare il vero, chiedere specifiche, interpretare modi/toni/cose dette (es. se la persona ostica si alza e se ne va, anche tu ti alzi e vai via)",
    "Solo in forma teorica",
    "Senza coinvolgere episodi reali"
  ],
  answer: 1,
  explain: "Esercizio 13: allenare con grande realtà; farsi raccontare il vero, chiedere specifiche e interpretare i comportamenti reali della persona ostica."
},
{
  id: 145, module: "esercizi", type: "mc", difficulty: "alta",
  q: "ESERCIZIO 13. Cosa potresti dover toccare in questo esercizio, che lo rende molto importante?",
  options: [
    "La scala delle emozioni",
    "Il 'punto zero' della persona; l'allenatore deve mettere tutta l'intenzione affinché lo studente esca con la determinazione di gestirla davvero",
    "La piramide di vendita",
    "Il glossario"
  ],
  answer: 1,
  explain: "Esercizio 13, punto 3: potresti avere a che fare con il 'punto zero' della persona; l'allenatore mette tutta l'intenzione perché lo studente esca deciso a gestirla."
},

/* ============== MODULO 7 - ESERCIZI SPECIALI E VENDITE ============== */
{
  id: 146, module: "speciali", type: "mc", difficulty: "media",
  q: "ESERCIZIO 'CHE COSA FAI'. Qual è lo scopo e una regola fondamentale?",
  options: [
    "Far recitare lo studente; va letto e studiato prima",
    "Apprendimento e acquisizione dei dati di un argomento/sezione; NON va letto/studiato prima dallo studente",
    "Allenare la voce a distanza",
    "Dare apprezzamenti ai colleghi"
  ],
  answer: 1,
  explain: "'Che Cosa Fai': scopo apprendimento/acquisizione dei dati; lo studente non deve leggerlo/studiarlo prima. L'allenatore legge la domanda e lo studente risponde con le nozioni principali."
},
{
  id: 147, module: "speciali", type: "mc", difficulty: "media",
  q: "ESERCIZIO 'CHE COSA FAI'. Cosa fa l'allenatore se la risposta dello studente non è esaustiva?",
  options: [
    "Dà comunque il riconoscimento e prosegue",
    "Fa leggere la risposta al cliente e poi ripete la domanda per ottenere la risposta corretta; nessun coaching",
    "Spiega lui stesso la risposta come un professore",
    "Passa direttamente all'esercizio successivo"
  ],
  answer: 1,
  explain: "'Che Cosa Fai': se la risposta non è esaustiva, l'allenatore fa leggere la risposta al cliente e poi ripete la domanda. Non si fa coaching, non si tira su un caso; si riporta lo studente ai dati."
},
{
  id: 148, module: "speciali", type: "mc", difficulty: "media",
  q: "ESERCIZIO 'FAR DESIDERARE'. Qual è lo scopo?",
  options: [
    "Far memorizzare i toni",
    "Ottenere un risultato dal collaboratore, facendogli identificare un risultato che esegue con entusiasmo e desiderio",
    "Correggere un collaboratore",
    "Imparare a guardare negli occhi"
  ],
  answer: 1,
  explain: "'Far Desiderare': scopo ottenere un risultato dal collaboratore (fargli identificare un risultato che esegue con entusiasmo e desiderio). Si studia/allena in tutti i percorsi che richiedono leadership (Direzione Vendite, Delega, Leadership…)."
},
{
  id: 149, module: "speciali", type: "open", difficulty: "alta",
  q: "ESERCIZIO 'FAR DESIDERARE'. Descrivi come si svolge (i passaggi).",
  model: "Trattare episodi reali del cliente. Il cliente approccia il collaboratore (seguendo in grandi linee la piramide rovesciata). Interesse vero e sincero per la persona, non solo per il ruolo. Tramite domande (indagine) comprende un desiderio o una meta del collaboratore. Poi la parte decisiva: riprende il desiderio del collaboratore (stimolazione) e gli elenca/fa ripetere le azioni operative da compiere per ottenere il risultato. Ottiene l'accordo e si passa all'azione (lo motiva). L'allenatore chiede quando farà l'esercizio nella realtà e lo comunica al consulente che monitorerà.",
  keywords: ["episodi reali", "approccio", "piramide rovesciata", "interesse vero", "indagine", "desiderio", "stimolazione", "azioni operative", "accordo"],
  explain: "'Far Desiderare' (p.39 + slide): approccio, interesse vero, indagine del desiderio, stimolazione con elenco azioni operative, accordo e azione."
},
{
  id: 150, module: "speciali", type: "open", difficulty: "alta",
  q: "VENDITE. Elenca le fasi della piramide di vendita con il rispettivo scopo.",
  model: "1) Approccio: creare feeling, il cliente è a suo agio e si fida. 2) Indagine: comprendere il vero problema/esigenza (fine fase: aver capito di cosa ha bisogno, verificandolo). 3) Stimolazione: far comprendere al cliente che ha un problema e non ha la soluzione ('infilare il coltello nella piaga'), finché chiede la soluzione. 4) Presentazione prodotto: presentare solo l'esigenza di cui ha bisogno. 5) Superamento obiezioni: superare gli eventuali dubbi del cliente.",
  keywords: ["approccio", "feeling", "indagine", "problema", "stimolazione", "coltello", "presentazione", "obiezioni"],
  explain: "Slide Vendite: Approccio → Indagine → Stimolazione → Presentazione prodotto → Superamento obiezioni (piramide completa)."
},
{
  id: 151, module: "speciali", type: "mc", difficulty: "media",
  q: "VENDITE. A quale fase corrisponde l'espressione 'infilare il coltello nella piaga'?",
  options: [
    "Approccio",
    "Indagine",
    "Stimolazione (far comprendere che ha un problema e non possiede la soluzione, finché chiede la soluzione)",
    "Superamento obiezioni"
  ],
  answer: 2,
  explain: "Slide Vendite: la Stimolazione fa comprendere al cliente che ha un problema/esigenza e non possiede la soluzione ('infilare il coltello nella piaga'); fine fase: il cliente chiede la soluzione."
},

/* ============== MODULO 8 - PRINCIPI DEL COMANDO (Es. 6-9) ============== */
{
  id: 152, module: "comando", type: "mc", difficulty: "media",
  q: "PRINCIPI DEL COMANDO. Qual è lo scopo del manuale 'Principi del Comando'?",
  options: [
    "Insegnare a vendere di più",
    "Insegnare allo studente a ottenere l'esecuzione dei suoi comandi, mantenendo gli umori alti e costanti, usando sia l'intenzione verbale sia l'intervento fisico, e a gestire i collaboratori con la sola intenzione per raggiungere i risultati",
    "Insegnare a redigere relazioni",
    "Insegnare la meditazione"
  ],
  answer: 1,
  explain: "Slide 'Scopo del manuale': ottenere l'esecuzione dei comandi mantenendo umori alti e costanti, con intenzione verbale e intervento fisico, e gestire i collaboratori con la sola intenzione."
},
{
  id: 153, module: "comando", type: "mc", difficulty: "media",
  q: "PRINCIPI DEL COMANDO. Come viene definita l'INTENZIONE?",
  options: [
    "Il comando verbale dato a voce alta",
    "Desiderio intenso, volontà e decisione; è il fattore di comando più di qualsiasi altra cosa; non è il comando verbale ma l'onda portante che porta con sé la verbalizzazione (processo continuo)",
    "La capacità di restare fermi",
    "Un riconoscimento"
  ],
  answer: 1,
  explain: "Slide: INTENZIONE = desiderio intenso, volontà e decisione; non è il comando verbale ma l'onda portante. «Una cosa succede perché si intende farla succedere»."
},
{
  id: 154, module: "comando", type: "mc", difficulty: "media",
  q: "PRINCIPI DEL COMANDO. Come viene definito il CONTROLLO?",
  options: [
    "La capacità di ascoltare",
    "L'abilità di avviare, modificare e fermare qualcuno o qualcosa per far andare le cose come si vuole; la pura capacità di far andare le cose come uno vuole",
    "La pura capacità di restare immobili",
    "Il rispetto degli orari"
  ],
  answer: 1,
  explain: "Slide: CONTROLLO = abilità di avviare, modificare e fermare qualcuno/qualcosa; «pura capacità di far andare le cose come uno vuole»."
},
{
  id: 155, module: "comando", type: "mc", difficulty: "alta",
  q: "PRINCIPI DEL COMANDO. Come viene definito il POSTULATO (slide)?",
  options: [
    "Un comando fisico",
    "Postum + lato: una proposizione/principio che si accetta come vero senza bisogno di dimostrazione; un desiderio autocreato che si manifesta come sogno/progetto che non lascia dubbi sulla realizzazione ('decidere oggi come sarà il domani')",
    "Un riconoscimento dato a voce alta",
    "La fase finale di un esercizio"
  ],
  answer: 1,
  explain: "Slide: POSTULATO = postum + lato; affermazione considerata vera senza dimostrazione; desiderio autocreato; 'decidere oggi come sarà il domani'."
},
{
  id: 156, module: "comando", type: "mc", difficulty: "media",
  q: "PRINCIPI DEL COMANDO – ESERCIZIO 6 (Esercitare il controllo fisico su un'altra persona). Da quante parti è composto?",
  options: [
    "Una parte",
    "Due parti: (1) muovere un corpo che non è il proprio senza comando verbale; (2) muovere un altro corpo con i comandi mentre li dà",
    "Tre parti",
    "Quattro parti"
  ],
  answer: 1,
  explain: "Slide Es.6: due parti. Parte 1: muovere un corpo che non è il proprio senza comando verbale. Parte 2: muovere un altro corpo con i comandi e abituarsi ai corretti comandi di controllo fisico."
},
{
  id: 157, module: "comando", type: "mc", difficulty: "media",
  q: "PRINCIPI DEL COMANDO – ESERCIZIO 6, Parte 1. Come si svolge?",
  options: [
    "Studente e allenatore seduti a 1 metro",
    "Camminano per la sala; lo studente è sempre alla destra dell'allenatore e, in silenzio, ne dirige il corpo (avviando, camminando/modificando e fermando gentilmente) senza toccare le pareti",
    "In piedi a 15 metri leggendo Pinocchio",
    "Seduti dandosi le spalle"
  ],
  answer: 1,
  explain: "Slide Es.6 Parte 1: camminano per la sala, studente alla destra dell'allenatore, dirige il corpo in silenzio (avviare, camminare, fermare) senza toccare le pareti."
},
{
  id: 158, module: "comando", type: "mc", difficulty: "alta",
  q: "PRINCIPI DEL COMANDO – ESERCIZIO 7 (Controllo fisico eccellente). Quali comandi si usano (seconda parte, asse muro-muro ~10 metri)?",
  options: [
    "'Via', 'Errore', 'Fine'",
    "'Guarda quel muro' – 'Grazie'; 'Cammina fino a quel muro' – 'Grazie'; 'Tocca il muro' – 'Grazie'; 'Girati' – 'Grazie'",
    "'Alzati' – 'Siediti'",
    "'I venditori vendono?'"
  ],
  answer: 1,
  explain: "Slide Es.7: comandi 'Guarda quel muro/Cammina fino a quel muro/Tocca il muro/Girati', ciascuno seguito da 'Grazie'. Studente sempre alla destra dell'allenatore (tranne quando si girano)."
},
{
  id: 159, module: "comando", type: "mc", difficulty: "alta",
  q: "PRINCIPI DEL COMANDO – ESERCIZIO 7. Nella fase finale, quali sono le UNICHE 3 cose dell'allenatore che lo studente deve ascoltare?",
  options: [
    "'Sì', 'No', 'Forse'",
    "'VIA', 'FINE', 'ERRORE' (l'allenatore cerca in tutti i modi di impedire il controllo; se lo studente esita è errore; l'allenatore non può lasciarsi cadere a terra)",
    "'Guarda', 'Cammina', 'Tocca'",
    "'Alzati', 'Siediti', 'Grazie'"
  ],
  answer: 1,
  explain: "Slide Es.7: le sole 3 cose da ascoltare sono VIA, FINE, ERRORE. L'allenatore ostacola in ogni modo; se lo studente esita è errore; l'allenatore non può lasciarsi cadere a terra."
},
{
  id: 160, module: "comando", type: "mc", difficulty: "media",
  q: "PRINCIPI DEL COMANDO – ESERCIZIO 8 (Intenzione pura su un oggetto). A quale 'tono' si riferisce e qual è lo scopo?",
  options: [
    "TONO 20; scopo allenare la voce",
    "TONO 40; far emergere l'intenzione nel manager e renderlo disposto a usarla, produrre un'intenzione costante, rendere chiaro che l'intenzione è diversa dalle parole (dirigere oggetti e persone tramite postulati)",
    "TONO 10; scopo dare riconoscimenti",
    "TONO 30; scopo correggere collaboratori"
  ],
  answer: 1,
  explain: "Slide Es.8: TONO 40; far emergere e usare l'intenzione, renderla costante, chiarire che l'intenzione è diversa dalle parole; ottenere obbedienza non basata interamente su comandi verbali."
},
{
  id: 161, module: "comando", type: "mc", difficulty: "media",
  q: "PRINCIPI DEL COMANDO – ESERCIZIO 8. Quale oggetto si usa e come inizia l'esercizio?",
  options: [
    "Una sedia, che si sposta a parole",
    "Un portacenere: all'inizio lo studente lo tiene e usa le mani per fargli eseguire manualmente i comandi che dà, allenando una parte fondamentale alla volta",
    "Il libro di Pinocchio",
    "Cinque monetine"
  ],
  answer: 1,
  explain: "Slide Es.8: si usa un portacenere; all'inizio lo studente lo tiene e gli fa eseguire manualmente i comandi. Non passare al gradino successivo finché il precedente non è conseguito con efficacia."
},
{
  id: 162, module: "comando", type: "mc", difficulty: "media",
  q: "PRINCIPI DEL COMANDO – ESERCIZIO 9 (Intenzione pura su una persona). Qual è lo scopo?",
  options: [
    "Imparare a guardare negli occhi",
    "Rendere il manager disposto a ottenere obbedienza dai collaboratori senza farsi fermare e portarli ai risultati attesi gestendoli tramite la sola intenzione",
    "Memorizzare la scala dei toni",
    "Allenare la comunicazione a distanza"
  ],
  answer: 1,
  explain: "Slide Es.9: ottenere obbedienza senza farsi fermare/deviare/intimidire e gestire i collaboratori tramite la sola intenzione portandoli ai risultati."
},
{
  id: 163, module: "comando", type: "mc", difficulty: "media",
  q: "PRINCIPI DEL COMANDO – ESERCIZIO 9. Quali comandi tipici si usano?",
  options: [
    "'Guarda quel muro' – 'Grazie'",
    "'Alzati' – 'Grazie'; 'Siediti su quella sedia' – 'Grazie' (l'allenatore cerca di spezzare l'intenzione pura dello studente; lo studente usa la quantità esatta di sforzo fisico più un'intenzione irresistibile non espressa verbalmente)",
    "'I ricambi arrivano?'",
    "'Via' – 'Fine'"
  ],
  answer: 1,
  explain: "Slide Es.9: 'Alzati'–'Grazie', 'Siediti su quella sedia'–'Grazie'. Lo studente esercita un'intenzione limpida; l'allenatore cerca di spezzarla; usare lo sforzo fisico esatto + intenzione irresistibile non verbale."
},
{
  id: 164, module: "comando", type: "tf", difficulty: "base",
  q: "PRINCIPI DEL COMANDO. Vero o Falso: il principio di fondo è 'Una cosa succede perché si intende farla succedere'.",
  answer: true,
  explain: "Slide sulla definizione di intenzione: «UNA COSA SUCCEDE PERCHÉ SI INTENDE FARLA SUCCEDERE»."
},

/* ============== MODULO 9 - CASI PRATICI 'CHE COSA FAI' (solo supervisore) ============== */
{
  id: 165, module: "casi", type: "mc", difficulty: "media",
  q: "CASO: lo studente ti dice 'non ho capito bene l'esercizio'. Che cosa fai?",
  options: [
    "Glielo rispieghi a parole tue come un professore",
    "Prendo il manuale, riporto il cliente ai dati del manuale, glielo faccio rileggere a voce alta e mi accerto che comprenda",
    "Gli dici di provare comunque",
    "Cambi esercizio"
  ],
  answer: 1,
  explain: "Che Cosa Fai (solo supervisore) n.1: prendere il manuale, riportare ai dati, far rileggere a voce alta, accertarsi della comprensione."
},
{
  id: 166, module: "casi", type: "mc", difficulty: "media",
  q: "CASO: lo studente dice di avere mal di testa e vuole prendere un antidolorifico. Che cosa fai?",
  options: [
    "Gli fai prendere subito il medicinale",
    "Con Punti di contatto/Affinità/Comunicazione gli spiego che può capitare, di resistere, e continuo a fargli fare l'esercizio",
    "Interrompi la giornata",
    "Lo mandi a casa"
  ],
  answer: 1,
  explain: "Che Cosa Fai (solo supervisore) n.2: con affinità spiegare che può capitare, resistere e continuare l'esercizio (i fenomeni fisici spesso si annullano con qualche minuto di allenamento)."
},
{
  id: 167, module: "casi", type: "mc", difficulty: "media",
  q: "CASO: durante un esercizio lo studente si autocorregge dicendo 'Scusa, ho sbagliato'. Che cosa fai?",
  options: [
    "Lo lodi per l'onestà",
    "Con affinità gli dai 'Errore perché ti sei autocorretto. Sono io che ti correggo. Andiamo avanti'",
    "Lo ignori",
    "Gli fai ripetere tutto l'esercizio da capo in silenzio"
  ],
  answer: 1,
  explain: "Che Cosa Fai (solo supervisore) n.3: dare 'Errore perché ti sei autocorretto. Sono io che ti correggo. Andiamo avanti'. (Coerente con il punto b dell'allenare: l'auto-correzione introverte.)"
},
{
  id: 168, module: "casi", type: "mc", difficulty: "media",
  q: "CASO: lo studente svolge 'Guardare' (o 'Guardare Provocato') e ha continue reazioni. Che cosa fai?",
  options: [
    "Lo fermi e concludi l'esercizio",
    "Gli do riconoscimento e lo rimetto sull'esercizio; se non riuscisse di nuovo, lo porto a studiare 'Ostacoli al Confronto', spiegando che è una procedura standard per aiutarlo",
    "Cambi allenatore",
    "Gli fai saltare l'esercizio"
  ],
  answer: 1,
  explain: "Che Cosa Fai (solo supervisore) n.4-5: riconoscimento e rimettere sull'esercizio; se persiste, far studiare 'Ostacoli al Confronto' come procedura standard."
},
{
  id: 169, module: "casi", type: "mc", difficulty: "media",
  q: "CASO: lo studente vuole uscire dalla classe perché si sente confuso e le urla gli danno fastidio. Che cosa fai?",
  options: [
    "Lo lasci uscire definitivamente",
    "Con molto tatto concludo il ciclo e lo tranquillizzo; se proprio non riesco a chiudere il ciclo lo accompagno fuori, gli faccio prendere una boccata d'aria, lo faccio parlare un po' e poi rientro in sala insieme a lui",
    "Lo costringi a restare seduto",
    "Chiami il DT per sostituirlo"
  ],
  answer: 1,
  explain: "Che Cosa Fai (solo supervisore) n.6: chiudere il ciclo con tatto e tranquillizzare; se necessario accompagnarlo fuori per una boccata d'aria, farlo parlare e rientrare insieme."
},
{
  id: 170, module: "casi", type: "mc", difficulty: "alta",
  q: "CASO: lo studente vuole uscire perché sta avendo un attacco di panico. Che cosa fai?",
  options: [
    "Gli fai prendere un farmaco e lo mandi a casa",
    "Lo tranquillizzo e con tatto lo accompagno fuori a fare gli esercizi all'aria aperta: alla sua destra, gli indico 'guarda quella bandiera', 'guarda la punta di quel tetto', 'guarda la punta di quella montagna', verificando ogni volta un cenno di conferma, per ~10 minuti; quando gli indicatori migliorano, lo riporto in classe con accordo",
    "Lo lasci da solo finché si calma",
    "Interrompi tutto e chiudi la giornata"
  ],
  answer: 1,
  explain: "Che Cosa Fai (solo supervisore) n.7: esercizi all'aria aperta, alla destra del cliente, indicandogli oggetti da guardare con conferma del capo per ~10 minuti; quando gli indicatori migliorano (battito rallentato, meno agitato) si rientra con accordo."
},
{
  id: 171, module: "casi", type: "mc", difficulty: "media",
  q: "CASO: un allenatore ti chiede di continuare un esercizio all'esterno della sala perché il cliente si sente distratto. Che cosa fai?",
  options: [
    "Acconsenti, è più comodo",
    "Ti assicuri che l'esercizio continui in sala pratica e spieghi allo studente che il mondo è pieno di distrazioni e che proprio ora sta allenando la sua abilità di non farsi distrarre",
    "Sospendi l'esercizio",
    "Cambi esercizio"
  ],
  answer: 1,
  explain: "Che Cosa Fai (solo supervisore) n.8: l'esercizio continua in sala; le distrazioni non possono tangere la nostra attenzione, ed è proprio ciò che si sta allenando."
},
{
  id: 172, module: "casi", type: "mc", difficulty: "media",
  q: "CASO: lo studente è su 'Guardare Provocato' e ti accorgi che trattiene. Che cosa fai?",
  options: [
    "Gli dici di smettere di trattenersi",
    "Tramite affinità lo invito a leggere dal manuale qual è lo scopo dell'esercizio, mi accerto che abbia compreso e lo rimetto a fare l'esercizio",
    "Cambi esercizio",
    "Gli dai un riconoscimento e prosegui"
  ],
  answer: 1,
  explain: "Che Cosa Fai (solo supervisore) n.9: far leggere dal manuale lo scopo dell'esercizio, accertarsi della comprensione e rimettere sull'esercizio."
},
{
  id: 173, module: "casi", type: "mc", difficulty: "media",
  q: "CASO: lo studente è su 'Comunicare con un'emozione positiva' e non ricorda la definizione dei toni. Che cosa fai?",
  options: [
    "Gliele spieghi tu rapidamente",
    "Tramite affinità lo rimando in sala studio, gli faccio ricercare tutte le parole dei toni emotivi, gliele faccio studiare e poi mi accerto che le abbia comprese realmente",
    "Salti quei toni",
    "Gli fai indovinare le definizioni"
  ],
  answer: 1,
  explain: "Che Cosa Fai (solo supervisore) n.10: rimandare in sala studio a ricercare e studiare le parole dei toni, accertandosi della reale comprensione."
},
{
  id: 174, module: "casi", type: "mc", difficulty: "media",
  q: "CASO: nonostante tu abbia fatto tutto il dovuto, lo studente rimane distratto. Che cosa fai?",
  options: [
    "Lo mandi a casa",
    "Lo fermo e gli chiedo 'Hai una cosa impellente da risolvere?', lo invito ad andare fuori per un massimo di 10 minuti a gestire la cosa, poi a rientrare in sala ad allenarsi",
    "Continui a insistere all'infinito",
    "Cambi percorso"
  ],
  answer: 1,
  explain: "Che Cosa Fai (solo supervisore) n.11: chiedere 'Hai una cosa impellente da risolvere?', concedere max 10 minuti fuori per gestirla, poi rientro."
},

/* ============== MODULO 10 - RIMEDI, CONFRONTO E POLICY ============== */
{
  id: 175, module: "rimedi", type: "mc", difficulty: "media",
  q: "Se durante il training un cliente si BLOCCA (specialmente sui primi 3 esercizi) e non riusciamo a gestirlo, cosa si fa?",
  options: [
    "Si interrompe il percorso",
    "Lo si rimanda in aula teoria e, in accordo con il responsabile dell'aula, lo si mette su 'Difficoltà nell'Affrontare' / 'Ostacoli al Confronto' per rimuovere i blocchi che gli impediscono di affrontare la situazione",
    "Si cambia solo allenatore",
    "Si salta ai primi esercizi più facili"
  ],
  answer: 1,
  explain: "Slide + manuale: se non si riesce a gestire il blocco, rimandare in aula teoria e mettere la persona su 'Difficoltà nell'Affrontare'/'Ostacoli al Confronto'."
},
{
  id: 176, module: "rimedi", type: "open", difficulty: "alta",
  q: "OSTACOLI AL CONFRONTO. Quali sono i 4 possibili ostacoli al confronto descritti?",
  model: "1) Segreti (cose fatte che non vorremmo l'altra persona sapesse). 2) Motivatori (azioni 'compensative' che ci aspettiamo di ricevere per qualcosa di male che abbiamo fatto). 3) Scarsa autodisciplina (poco controllo di sé). 4) Timidezza a livello personale (non essere disposti a stare al centro dell'attenzione).",
  keywords: ["segreti", "motivatori", "autodisciplina", "timidezza"],
  explain: "Ostacoli al Confronto (pp.46-47): segreti, motivatori, scarsa autodisciplina, timidezza."
},
{
  id: 177, module: "rimedi", type: "mc", difficulty: "alta",
  q: "OSTACOLI AL CONFRONTO. Cosa sono i 'motivatori'?",
  options: [
    "Frasi che motivano i collaboratori",
    "Azioni 'compensative' che l'individuo si aspetta di ricevere dall'altra persona per compensare qualcosa di male che lui ha fatto; lo portano a interpretare come negative le azioni altrui e a non riuscire ad affrontare quella persona",
    "Premi economici",
    "Riconoscimenti dati durante gli esercizi"
  ],
  answer: 1,
  explain: "Ostacoli al Confronto: i motivatori sono azioni compensative attese; chi ha commesso azioni non ottimali tende a interpretare come negative le azioni altrui e non riesce ad affrontare la persona perché 'ha bisogno' che questa commetta azioni negative."
},
{
  id: 178, module: "rimedi", type: "mc", difficulty: "alta",
  q: "AZIONI NON EFFICIENTI. Cosa afferma la teoria della 'dissonanza cognitiva' applicata qui?",
  options: [
    "Che dimentichiamo le azioni sbagliate",
    "Quando commettiamo un'azione non efficiente lo sappiamo e ci sentiamo dissonanti; per tornare assonanti tendiamo a ridefinire noi stessi così da sentire che non è poi così grave, e questo ci porta a continuare a eseguire l'azione non efficiente",
    "Che le azioni efficienti generano stress",
    "Che il giudizio altrui è irrilevante"
  ],
  answer: 1,
  explain: "Relazione e analisi delle azioni non efficienti (p.48): la dissonanza cognitiva porta a ridefinirsi per ridurre il disagio, perpetuando l'azione non efficiente. L'esercizio serve a scardinare questo meccanismo."
},
{
  id: 179, module: "rimedi", type: "mc", difficulty: "alta",
  q: "AZIONI NON EFFICIENTI. Quali due tipi di azioni non efficienti si analizzano?",
  options: [
    "Azioni interne ed esterne",
    "a) Azioni che hai FATTO e che, col senno di poi, non avresti voluto/dovuto fare; b) Azioni che hai OMESSO di fare e che senti avresti potuto/dovuto fare (inclusi i compromessi con persone improduttive)",
    "Azioni gravi e lievi",
    "Azioni passate e future"
  ],
  answer: 1,
  explain: "Azioni non efficienti (p.48): primo tipo = qualcosa che hai fatto e non avresti dovuto; secondo tipo = qualcosa che hai omesso di fare. Per ciascuna: episodio specifico, circostanze, cosa hai fatto/omesso, conseguenze negative (e, per le omissioni, cosa avresti dovuto fare)."
},
{
  id: 180, module: "rimedi", type: "mc", difficulty: "media",
  q: "POLICY su alcol e farmaci durante il training. Quale affermazione è corretta?",
  options: [
    "È permesso un bicchiere di vino a cena tra le due giornate",
    "Niente alcool tra la prima e la seconda giornata; se il cliente sta prendendo farmaci/antinfiammatori non può partecipare; se durante il training prende un medicinale deve interrompere il training",
    "I farmaci non influiscono sul training",
    "Si può partecipare anche assumendo psicofarmaci"
  ],
  answer: 1,
  explain: "Slide 'Durante il training': no alcool tra prima e seconda giornata; con farmaci/antinfiammatori non si partecipa; se assume un medicinale durante il training, lo interrompe."
},
{
  id: 181, module: "rimedi", type: "tf", difficulty: "media",
  q: "POLICY. Vero o Falso: secondo le slide, una persona che assume psicofarmaci può comunque partecipare al training della sala COM.",
  answer: false,
  explain: "Slide 'Durante il training': i casi con farmaci importanti non partecipano; sugli psicofarmaci la slide è esplicitamente contraria ('se prende psicofarmaci… non termino la frase'). Coerente col fatto che chi assume farmaci importanti non partecipa."
},
{
  id: 182, module: "rimedi", type: "mc", difficulty: "media",
  q: "Cosa rappresentano i 'Punti di contatto/Accordo, Feeling, Comunicazione' nel manuale?",
  options: [
    "Un esercizio specifico",
    "Lo strumento di base che il Supervisore/Allenatore deve mantenere sempre per restare in buona sintonia/affinità con lo studente (specie quando il cliente è in difficoltà, perché non deve sentirsi invalidato)",
    "Una fase della vendita",
    "Un comando dell'esercizio"
  ],
  answer: 1,
  explain: "Ricorrente nel manuale: mantenere sempre Punti di contatto/Accordo, Feeling, Comunicazione (affinità, realtà, comunicazione) per essere coerenti e non far sentire invalidato il cliente."
},
{
  id: 183, module: "rimedi", type: "tf", difficulty: "base",
  q: "POLICY (slide). Vero o Falso: 'Qui non si spiega, ci si allena' e 'Se hai i coglioni girati / tono basso, fatti un giro' (sii causativo).",
  answer: true,
  explain: "Slide 'Atteggiamento da Sala COM': qui non si spiega, ci si allena; sii causativo (se il tuo tono è basso anche il cliente scende di tono): 'fatti un giro'. I miglioramenti dello studente dipendono dall'allenatore."
},
{
  id: 184, module: "rimedi", type: "mc", difficulty: "media",
  q: "Qual è il risultato atteso della Sala COM per il cliente?",
  options: [
    "Diventare un bravo venditore e basta",
    "Un cliente che fa suoi i concetti della comunicazione e li utilizza in azienda e nella vita (esce con una vittoria e su di tono)",
    "Completare i 13 esercizi nel minor tempo possibile",
    "Ricevere un attestato"
  ],
  answer: 1,
  explain: "Slide 'Risultato della Sala COM': un cliente che fa suoi i concetti della comunicazione e li utilizza in azienda/vita. La sala COM è la più potente ma anche la più pericolosa: o la persona si sblocca e vince, o si blocca e diventa un cliente fermo e critico."
},
{
  id: 185, module: "rimedi", type: "mc", difficulty: "media",
  q: "Quando inizia il lavoro da Allenatore/Supervisore?",
  options: [
    "Quando il cliente entra in sala",
    "Durante la riunione di programmazione: devi avere chiaro per quale motivo il cliente verrà in sala COM",
    "Solo a fine percorso",
    "Quando l'allenatore lo decide"
  ],
  answer: 1,
  explain: "Slide: il lavoro inizia durante la riunione di programmazione; bisogna avere chiaro per quale motivo il cliente verrà in sala COM (qual è la sua 'rovina' di COM)."
}

];

/* Esporta per app.js */
if (typeof module !== "undefined") { module.exports = { MODULES, QUESTIONS }; }
