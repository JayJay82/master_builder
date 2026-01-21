
# PC Master Builder - Documentazione Tecnica

Questa applicazione è uno strumento avanzato per la configurazione di PC desktop personalizzati. Permette agli utenti di selezionare componenti hardware compatibili e ricevere consulenza in tempo reale tramite Intelligenza Artificiale (Google Gemini).

## 1. Architettura del Sistema

L'applicazione segue un pattern architetturale moderno basato su **React (Single Page Application)** con una gestione dello stato centralizzata.

### Tecnologie Utilizzate:
- **React 19**: Core framework per la gestione della UI e del ciclo di vita dei componenti.
- **Tailwind CSS**: Framework utility-first per uno stile moderno, responsive e performante.
- **Google Gemini API (SDK @google/genai)**: Integrazione AI per l'analisi della configurazione.
- **TypeScript**: Garantisce robustezza del codice tramite tipizzazione forte di componenti hardware e stati di compatibilità.

### Struttura dei File:
- `App.tsx`: Il "Cervello" dell'app. Gestisce lo stato globale della build (`BuildState`), la navigazione tra categorie e la logica di business per la compatibilità.
- `types.ts`: Definisce le interfacce fondamentali (`PCComponent`, `BuildState`, `ComponentCategory`).
- `constants.tsx`: Funge da database locale (mock) contenente i componenti disponibili e le loro specifiche tecniche.
- `geminiService.ts`: Modulo isolato per la comunicazione con il modello `gemini-3-flash-preview`.
- `components/`: Componenti UI riutilizzabili e atomici (`ComponentCard`, `BuildSummary`).

---

## 2. Funzionalità Dettagliate

### A. Selezione Intelligente (Component Selection)
L'utente naviga attraverso le categorie standard di un PC (CPU, Motherboard, RAM, ecc.). La selezione di un componente aggiorna immediatamente il riepilogo e ricalcola i costi e i consumi energetici.

### B. Motore di Compatibilità (Compatibility Engine)
L'app esegue controlli logici in tempo reale durante la navigazione:
1.  **Socket Check**: Impedisce la selezione di una scheda madre non compatibile con la CPU scelta (es. impedisce di montare un Intel LGA1700 su una scheda AMD AM5).
2.  **Power Analysis**: Calcola la somma del TDP/Wattaggio stimato di tutti i componenti e lo confronta con la capacità dell'alimentatore (PSU) selezionato. Se il consumo supera la capacità, il PSU viene segnalato o i modelli sottodimensionati vengono disabilitati.

### C. Riepilogo Dinamico (Build Summary Sidebar)
Una barra laterale fissa fornisce un feedback immediato:
- **Prezzo Totale**: Aggiornato istantaneamente.
- **Contatore Componenti**: Indica il progresso della configurazione.
- **Indicatore Energetico**: Una barra di progresso visiva che mostra il carico stimato sul PSU.

---

## 3. Integrazione AI (The AI Advisor)

La caratteristica distintiva è il pulsante **"Get AI Advice"**. 

**Come funziona:**
1.  L'applicazione serializza l'attuale `BuildState` in una stringa leggibile.
2.  Invia un prompt strutturato a Gemini chiedendo di agire come un esperto hardware.
3.  Il modello analizza:
    -   **Target di Performance**: (es. "Questa build è perfetta per il gaming 4K").
    -   **Colli di Bottiglia (Bottlenecks)**: Identifica se una CPU economica sta limitando una GPU di fascia alta.
    -   **Suggerimenti**: Propone alternative o miglioramenti specifici.
4.  La risposta viene renderizzata dinamicamente in formato Markdown all'interno dell'interfaccia.

---

## 4. Design e UX
L'estetica è ispirata ai moderni "Dark Mode Dashboard" per gamer e professionisti:
- **Responsive**: Layout flessibile che passa da una visualizzazione a due colonne (Desktop) a una singola colonna (Mobile).
- **Feedback Visivo**: Utilizzo di bordi colorati (Blu per selezionato, Rosso per incompatibile) e animazioni CSS per transizioni fluide.
- **Accessibilità**: Utilizzo di contrasti elevati e font leggibili (Inter).
