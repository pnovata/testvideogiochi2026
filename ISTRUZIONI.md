# Come Collegare il Quiz a Google Sheets (Excel di Google)

Non potendo creare in automatico un file nel tuo account Google, ecco i passaggi esatti che devi seguire. Ci vorranno meno di 2 minuti!

## Passo 1: Crea un nuovo Foglio Google
1. Vai su [Google Sheets (Fogli)](https://docs.google.com/spreadsheets/) e accedi col tuo account Google.
2. Clicca su **"+" (Vuoto)** per creare un nuovo foglio di calcolo.
3. Dagli un nome in alto a sinistra (es. "Risultati Quiz Videogiochi").

## Passo 2: Inserisci il Codice (Google Apps Script)
1. Nel menu in alto del foglio appena creato, clicca su **Estensioni** > **Apps Script**.
2. Si aprirà una nuova scheda con un editor di codice vuoto che contiene un `function myFunction() {}`.
3. Cancella tutto quello che c'è scritto e **INCOLLA** tutto il contenuto del file `google_apps_script.js` che trovi in questa cartella.
4. Clicca sull'icona del floppy disk in alto (💾) per **Salvare**. (Se ti chiede un nome del progetto, chiamalo "Quiz Backend").

## Passo 3: Pubblica lo Script (Creare la Web App)
1. Sempre in quell'editor, in alto a destra troverai un pulsante blu chiamato **Esegui il deployment** (Deploy) o simile. Cliccaci sopra.
2. Clicca su **Nuovo Deployment**.
3. Clicca sull'icona a forma di ingranaggio ⚙️ di fianco a "Seleziona il tipo" e scegli **App Web**.
4. Nella schermata che compare:
   - **Descrizione**: Scrivi quello che vuoi (es. "v1").
   - **Esegui come**: Scegli "Me stesso (tua@email.com)".
   - **Chi ha accesso**: Scegli **"Chiunque"** (Molto importante altrimenti l'app HTML non riuscirà a inviarti i dati!).
5. Clicca su **Esegui il deploy**.
6. (Importante) Se è la prima volta, Google ti chiederà di "Autorizzare l'accesso". 
   - Clicca *Autorizza accesso*, seleziona il tuo account.
   - Probabilmente ti darà un avviso di sicurezza dicendo "Google non ha verificato quest'app". Clicca in basso su **Avanzate** e poi su *Apri Quiz Backend (non sicura)*. E infine seleziona *Consenti*.

## Passo 4: Ottieni l'URL e Inseriscilo
Alla fine del deployment ti apparirà una finestra con un **URL della web app**. 
È un link lungo (inizia con `https://script.google.com/macros/s/...`). 
1. **Copialo**.
2. Apri il file `main.js` di questo progetto.
3. Alla riga 2 troverai: `const GOOGLE_SCRIPT_WEB_APP_URL = "INSERISCI_QUI_IL_TUO_URL_DI_GOOGLE_APPS_SCRIPT";`
4. Sostituisci la scritta testuale incastrata tra le virgolette con l'URL appena copiato (mantenendo le virgolette stringa `"..."`).
5. **Salva `main.js`**!

## Fine!
Apri il file `index.html` facendo un doppio clic, gioca, e quando finisci troverai i tuoi punteggi apparire magicamente sul foglio Excel di Google!
