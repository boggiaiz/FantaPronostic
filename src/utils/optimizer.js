export const FORMATIONS = ["3-4-3","3-5-2","4-3-3","4-4-2","4-5-1","5-3-2","5-4-1"];

export function parseFormation(f) {
  const [d,c,a] = f.split("-").map(Number);
  return { P:1, D:d, C:c, A:a };
}

export function expectedScore(p) {
  return p.probPlay * (p.avgVote + p.expectedBonus);
}

// Indice Schierabilità 0–100
// 50% prob titolare · 25% qualità voto · 15% potenziale bonus · penalità news
export function schierability(p) {
  const pProb  = p.probPlay;
  const pQual  = Math.min(Math.max((p.avgVote - 5.5) / 2.0, 0), 1);
  const pBonus = Math.min(p.expectedBonus / 3.0, 1);
  const mult   = p.newsType === "red" ? 0.65 : p.newsType === "warn" ? 0.88 : 1.0;
  return Math.round((pProb * 0.50 + pQual * 0.25 + pBonus * 0.15) * mult * 100);
}

export function sColor(s) {
  return s >= 70 ? "#10b981" : s >= 45 ? "#f59e0b" : "#ef4444";
}
export function sLabel(s) {
  return s >= 70 ? "ALTO" : s >= 45 ? "MEDIO" : "BASSO";
}

export function optimizeLineup(players, formation, maxPerTeam = 3) {
  const req = parseFormation(formation);
  const sorted = [...players].sort((a, b) => expectedScore(b) - expectedScore(a));
  const selected = [], teamCount = {}, roleFilled = { P:0, D:0, C:0, A:0 };
  for (const p of sorted) {
    if (roleFilled[p.role] >= req[p.role]) continue;
    const tc = teamCount[p.team] || 0;
    if (tc >= maxPerTeam) continue;
    selected.push(p);
    roleFilled[p.role]++;
    teamCount[p.team] = tc + 1;
    if (selected.length === 11) break;
  }
  return selected;
}

export function bestFormation(players, maxPerTeam = 3) {
  return FORMATIONS
    .map(f => {
      const l = optimizeLineup(players, f, maxPerTeam);
      return { formation: f, score: l.reduce((s, p) => s + expectedScore(p), 0), lineup: l };
    })
    .sort((a, b) => b.score - a.score);
}
