# 🎯 Quiz del Supervisore di Sala Pratica (Sala COM · OSM)

Web app di **autoverifica** sul ruolo di **Supervisore di Sala Pratica / Sala COM**.
Funziona **completamente offline**: basta aprire `index.html` in un browser. Nessuna installazione, nessun server, nessuna dipendenza esterna.

## ✨ Caratteristiche

- **185 domande** ricavate fedelmente dal materiale di studio.
- **Domande aperte e chiuse**: scelta multipla, vero/falso, abbinamento e domande aperte.
- **Evidenziazione degli errori**: quando sbagli, la web app evidenzia la tua risposta e fa comparire **la risposta corretta** con la **spiegazione** e il riferimento alla fonte.
- **Domande aperte in autovalutazione**: scrivi la tua risposta, poi confrontala con la **risposta modello** e ti assegni *Corretta* / *Da rivedere*.
- **Studio per moduli** (10 capitoli) oppure **quiz completo**.
- **Esame finale simulato a tempo** (40 domande, soglia di superamento 70%).
- **Ripassa solo gli errori**: la app memorizza le domande sbagliate e te le ripropone.
- **Salvataggio progressi** nel browser (`localStorage`): punteggi per modulo, miglior punteggio, errori.

## 📚 Moduli

1. Il Codice del Supervisore
2. Ruoli e Definizioni
3. Glossario
4. Procedura di Gestione Sala
5. Allenare / Guidare lo Studente
6. I 13 Esercizi (Comunicare da Leader)
7. Esercizi Speciali e Vendite
8. Principi del Comando (Esercizi 6-9)
9. Casi Pratici "Che Cosa Fai"
10. Rimedi, Confronto e Policy

## 🚀 Come si usa

### In locale (offline)
1. Scarica/clona la cartella.
2. Fai doppio clic su **`index.html`** (si apre nel browser).
3. Pronto: funziona senza connessione.

### Pubblicare su GitHub Pages (per condividerlo con un link)
1. Crea un nuovo repository su GitHub e carica questi file.
2. Vai su **Settings → Pages**.
3. In *Build and deployment* scegli **Deploy from a branch**, branch `main`, cartella `/ (root)`.
4. Salva: dopo qualche minuto il quiz sarà online all'indirizzo
   `https://<tuo-utente>.github.io/<nome-repo>/`.

Comandi rapidi (da terminale, dentro la cartella del progetto):
```bash
git init
git add .
git commit -m "Quiz Supervisore di Sala Pratica"
git branch -M main
git remote add origin https://github.com/<tuo-utente>/<nome-repo>.git
git push -u origin main
```

## 🗂️ Struttura dei file

```
quiz-supervisore-sala-com/
├── index.html         # pagina principale
├── css/style.css      # stile
├── js/questions.js    # database delle 185 domande (modificabile)
└── js/app.js          # logica del quiz
```

## ✏️ Aggiungere o modificare domande

Apri `js/questions.js`. Ogni domanda è un oggetto. Tipi supportati:

```js
// Scelta multipla
{ id: 999, module:"codice", type:"mc", difficulty:"media",
  q:"Testo della domanda?",
  options:["A","B","C","D"], answer:2,           // indice (0-based) della corretta
  explain:"Spiegazione e fonte." }

// Vero / Falso
{ id:1000, module:"glossario", type:"tf", difficulty:"base",
  q:"Affermazione...", answer:true, explain:"..." }

// Abbinamento
{ id:1001, module:"esercizi", type:"match", difficulty:"alta",
  q:"Abbina...", pairs:[{left:"X",right:"Y"}, ...], explain:"..." }

// Aperta (autovalutazione)
{ id:1002, module:"ruoli", type:"open", difficulty:"media",
  q:"Domanda aperta...", model:"Risposta modello", keywords:["..."], explain:"..." }
```

`difficulty` può essere `"base"`, `"media"` o `"alta"`. `module` deve corrispondere a uno degli `id` in `MODULES`.

---

*Strumento di studio a uso personale/formativo. I contenuti derivano dai manuali e dalle slide forniti dall'utente.*
