# ⚽ Dinamo Pinta — Fantacalcio Optimizer

App web gratuita per gestire la tua squadra del fantacalcio con ottimizzatore di formazione, statistiche Serie A in tempo reale e indice di schierabilità.

---

## 🚀 Deploy in 5 minuti (tutto gratis)

### 1. Carica il progetto su GitHub

1. Vai su [github.com](https://github.com) → **New repository**
2. Nome: `dinamo-pinta` (o come vuoi)
3. Clicca **Create repository**
4. Trascina tutti i file di questa cartella nel repo, oppure usa:

```bash
cd dinamo-pinta
git init
git add .
git commit -m "first commit"
git remote add origin https://github.com/TUO_USERNAME/dinamo-pinta.git
git push -u origin main
```

---

### 2. Deploy su Vercel (gratis)

1. Vai su [vercel.com](https://vercel.com) → accedi con GitHub
2. Clicca **Add New → Project**
3. Seleziona il repo `dinamo-pinta`
4. Vercel rileva automaticamente Vite → clicca **Deploy**
5. In 60 secondi la tua app è online su `https://dinamo-pinta.vercel.app` 🎉

---

### 3. Aggiungi l'API per i dati live (opzionale ma consigliato)

1. Registrati gratis su [football-data.org](https://www.football-data.org/)
2. Copia la tua **API key** dalla dashboard
3. Su Vercel: **Settings → Environment Variables**
4. Aggiungi: `VITE_FOOTBALL_API_KEY` = `la_tua_chiave`
5. **Redeploy** → ora hai classifica e partite in tempo reale!

> Senza API key l'app funziona comunque con dati di esempio.

---

## 📱 Funzionalità

| Pagina | Cosa fa |
|--------|---------|
| **Home** | Dashboard con allerte giornata, top picks, modulo consigliato |
| **Optimizer** | Formazione ottimale con algoritmo ILP, analisi tutti i moduli |
| **Serie A** | Classifica, risultati e prossime partite con highlight squadre tue |
| **Rosa** | Tutti i tuoi giocatori con indice di schierabilità 0–100 |

### Indice di Schierabilità (0–100)
- 50% probabilità di essere titolare
- 25% qualità (media voto)
- 15% potenziale bonus
- Penalità automatica per notizie negative (🔴 −30%, 🟡 −10%)

---

## 💻 Sviluppo locale

```bash
npm install
cp .env.example .env   # aggiungi la tua API key
npm run dev            # apre su http://localhost:5173
```

---

## 🆓 Costi

| Servizio | Costo |
|----------|-------|
| Vercel hosting | **Gratis** |
| GitHub | **Gratis** |
| football-data.org API | **Gratis** (tier gratuito) |
| Dominio .vercel.app | **Gratis** |

**Totale: €0/mese** per uso personale/amici.

---

## 🔧 Personalizzazione

Per aggiornare la rosa, modifica `src/data.js` → array `INITIAL_PLAYERS`.

Ogni giocatore ha questi campi:
```js
{
  id: 1,
  name: 'De Gea',
  role: 'P',           // P | D | C | A
  team: 'Fio',
  avgVote: 6.4,        // media voto stagionale
  probPlay: 0.97,      // 0.0 → 1.0
  expectedBonus: 0.15, // bonus medi attesi a partita
  news: '✅ Titolare fisso...'
}
```
