// ─── Costanti ────────────────────────────────────────────────────────
export const FORMATIONS = ['3-4-3','3-5-2','4-3-3','4-4-2','4-5-1','5-3-2','5-4-1']
export const ROLE_COLORS = { P:'#f59e0b', D:'#3b82f6', C:'#10b981', A:'#ef4444' }
export const ROLE_LABELS = { P:'Portiere', D:'Difensore', C:'Centrocampista', A:'Attaccante' }

// ─── Rosa iniziale Dinamo Pinta ──────────────────────────────────────
export const INITIAL_PLAYERS = [
  { id:1,  name:'De Gea',         role:'P', team:'Fio', avgVote:6.4, probPlay:0.97, expectedBonus:0.15, news:'✅ Titolare fisso (96% presenze). Giocato vs Lecce 1-1 con buone parate.' },
  { id:2,  name:'Martinez Jo.',   role:'P', team:'Int', avgVote:6.3, probPlay:0.12, expectedBonus:0.1,  news:'🔴 Titolare STASERA in Coppa Italia vs Como. In Serie A gioca Sommer.' },
  { id:3,  name:'Christensen O.', role:'P', team:'Fio', avgVote:6.0, probPlay:0.02, expectedBonus:0.0,  news:'🔴 Terzo portiere Fiorentina. De Gea titolare inamovibile.' },
  { id:4,  name:'Luperto',        role:'D', team:'Cre', avgVote:6.1, probPlay:0.80, expectedBonus:0.1,  news:'✅ Nessuna notizia di infortuni o squalifiche. Titolare affidabile.' },
  { id:5,  name:'Cuadrado',       role:'D', team:'Pis', avgVote:6.0, probPlay:0.65, expectedBonus:0.2,  news:'🟡 Età (36 anni) e gestione minutaggio. Non sempre titolare.' },
  { id:6,  name:'Gosens',         role:'D', team:'Fio', avgVote:6.2, probPlay:0.15, expectedBonus:0.2,  news:'🔴 Infortunio vs Lecce (11\'): risentimento muscolare coscia sinistra. Prossima giornata a rischio.' },
  { id:7,  name:'Akanji',         role:'D', team:'Int', avgVote:6.2, probPlay:0.78, expectedBonus:0.1,  news:'🟡 Titolare in Coppa Italia. In campionato con Bastoni OUT dovrebbe giocare.' },
  { id:8,  name:'Celik',          role:'D', team:'Rom', avgVote:6.1, probPlay:0.72, expectedBonus:0.2,  news:'✅ Nessuna notizia particolare. Titolare con continuità.' },
  { id:9,  name:'Terracciano F.', role:'D', team:'Cre', avgVote:6.0, probPlay:0.65, expectedBonus:0.1,  news:'🟡 Titolare ma Cremonese in zona retrocessione. Rendimento discontinuo.' },
  { id:10, name:'Delprato',       role:'D', team:'Par', avgVote:6.1, probPlay:0.80, expectedBonus:0.1,  news:'✅ Titolare fisso. Nessun problema fisico noto.' },
  { id:11, name:'Solet',          role:'D', team:'Udi', avgVote:6.2, probPlay:0.80, expectedBonus:0.1,  news:'✅ Titolare affidabile. Nessuna notizia negativa.' },
  { id:12, name:'Zielinski',      role:'C', team:'Int', avgVote:6.3, probPlay:0.72, expectedBonus:0.5,  news:'🟡 Titolare stasera Coppa Italia. In Serie A concorrenza con Mkhitaryan.' },
  { id:13, name:'Pulisic',        role:'C', team:'Mil', avgVote:6.4, probPlay:0.78, expectedBonus:0.3,  news:'🟡 0 gol nel 2026. Forma opaca (borsite + bicipite femorale).' },
  { id:14, name:'Matic',          role:'C', team:'Sas', avgVote:6.0, probPlay:0.70, expectedBonus:0.2,  news:'✅ Titolare nel Sassuolo. Nessuna notizia negativa.' },
  { id:15, name:'Malinovskyi',    role:'C', team:'Gen', avgVote:6.2, probPlay:0.75, expectedBonus:0.5,  news:'✅ Titolare affidabile al Genoa. Nessuna notizia negativa.' },
  { id:16, name:'Strefezza',      role:'C', team:'Par', avgVote:6.3, probPlay:0.80, expectedBonus:0.6,  news:'✅ Titolare con continuità al Parma. Buon rendimento.' },
  { id:17, name:'Casadei',        role:'C', team:'Tor', avgVote:6.2, probPlay:0.75, expectedBonus:0.3,  news:'✅ Nessuna notizia negativa. Titolare al Torino.' },
  { id:18, name:'Rowe',           role:'C', team:'Bol', avgVote:6.3, probPlay:0.75, expectedBonus:0.5,  news:'🟡 Interesse mercato ma ancora al Bologna. Nessun infortunio.' },
  { id:19, name:'Sucic P.',       role:'C', team:'Int', avgVote:6.1, probPlay:0.50, expectedBonus:0.3,  news:'🟡 Jolly dell\'Inter. Alta concorrenza in mediana.' },
  { id:20, name:'Davis K.',       role:'A', team:'Udi', avgVote:6.3, probPlay:0.05, expectedBonus:0.9,  news:'🔴 INFORTUNIO: trauma distrattivo bicipite femorale destro (13 apr). Rientro stimato: 3 maggio.' },
  { id:21, name:'Vitinha O.',     role:'A', team:'Gen', avgVote:6.2, probPlay:0.70, expectedBonus:0.8,  news:'✅ Nessuna notizia negativa. Attaccante di riferimento del Genoa.' },
  { id:22, name:'Orban G.',       role:'A', team:'Ver', avgVote:6.2, probPlay:0.20, expectedBonus:0.8,  news:'🔴 RISCHIO SQUALIFICA: aggressione a un tifoso (19 apr). Rischia fino a 5 giornate.' },
  { id:23, name:'Meister',        role:'A', team:'Pis', avgVote:6.1, probPlay:0.65, expectedBonus:0.7,  news:'✅ Nessuna notizia negativa. Attaccante del Pisa.' },
  { id:24, name:'Ratkov',         role:'A', team:'Laz', avgVote:6.2, probPlay:0.65, expectedBonus:0.9,  news:'✅ Nessuna notizia negativa. Attaccante della Lazio.' },
  { id:25, name:'Durosinmi',      role:'A', team:'Pis', avgVote:6.1, probPlay:0.60, expectedBonus:0.7,  news:'✅ Nessuna notizia negativa. Attaccante del Pisa.' },
]

// ─── Logica algoritmo ────────────────────────────────────────────────
export function expectedScore(p) {
  return p.probPlay * (p.avgVote + p.expectedBonus)
}

export function schierability(p) {
  const pProb  = p.probPlay
  const pQual  = Math.min(Math.max((p.avgVote - 5.5) / 2.0, 0), 1)
  const pBonus = Math.min(p.expectedBonus / 3.0, 1)
  const mult   = p.news?.startsWith('🔴') ? 0.7 : p.news?.startsWith('🟡') ? 0.9 : 1.0
  return Math.round((pProb * 0.50 + pQual * 0.25 + pBonus * 0.15) * mult * 100)
}

export function schierabilityColor(s) {
  return s >= 70 ? '#10b981' : s >= 45 ? '#f59e0b' : '#ef4444'
}

export function parseFormation(f) {
  const [D, C, A] = f.split('-').map(Number)
  return { P:1, D, C, A }
}

export function optimizeLineup(players, formation, maxPerTeam = 3) {
  const req    = parseFormation(formation)
  const sorted = [...players].sort((a, b) => expectedScore(b) - expectedScore(a))
  const selected = [], teamCount = {}, roleFilled = { P:0, D:0, C:0, A:0 }
  for (const p of sorted) {
    if (roleFilled[p.role] >= req[p.role]) continue
    const tc = teamCount[p.team] || 0
    if (tc >= maxPerTeam) continue
    selected.push(p)
    roleFilled[p.role]++
    teamCount[p.team] = tc + 1
    if (selected.length === 11) break
  }
  return selected
}

export function bestFormation(players, maxPerTeam = 3) {
  return FORMATIONS
    .map(f => {
      const l = optimizeLineup(players, f, maxPerTeam)
      return { formation: f, score: l.reduce((s, p) => s + expectedScore(p), 0), lineup: l }
    })
    .sort((a, b) => b.score - a.score)
}
