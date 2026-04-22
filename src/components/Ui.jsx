import { ROLE_COLORS } from '../data.js'
import { schierability, schierabilityColor, expectedScore } from '../data.js'

// ─── Pill badge ──────────────────────────────────────────────────────
export function RoleBadge({ role }) {
  return (
    <span style={{
      background: ROLE_COLORS[role], color: '#fff',
      fontSize: 10, fontWeight: 800, borderRadius: 4,
      padding: '2px 5px', fontFamily: 'var(--font-mono)',
      flexShrink: 0,
    }}>{role}</span>
  )
}

// ─── Mini score bar ──────────────────────────────────────────────────
export function ScoreBar({ value, color, height = 4 }) {
  return (
    <div style={{ width: '100%', height, borderRadius: 2, background: 'rgba(255,255,255,0.07)' }}>
      <div style={{ width: `${Math.min(value, 100)}%`, height: '100%', borderRadius: 2, background: color, transition: 'width .3s' }} />
    </div>
  )
}

// ─── Player card ─────────────────────────────────────────────────────
export function PlayerCard({ player, isSelected, onRemove, expandedId, setExpandedId }) {
  const es  = expectedScore(player).toFixed(2)
  const idx = schierability(player)
  const sc  = schierabilityColor(idx)
  const isOpen = expandedId === player.id
  const label = idx >= 70 ? 'ALTO' : idx >= 45 ? 'MEDIO' : 'BASSO'
  const bc = isSelected ? 'var(--green)' : idx < 30 ? 'rgba(239,68,68,0.35)' : idx < 50 ? 'rgba(245,158,11,0.25)' : 'var(--border)'

  return (
    <div style={{
      borderRadius: 10, border: `1px solid ${bc}`,
      background: isSelected ? 'rgba(16,185,129,0.06)' : 'rgba(255,255,255,0.02)',
    }}>
      <div style={{ padding: '9px 11px', display: 'flex', alignItems: 'center', gap: 9, minHeight: 50 }}>
        <RoleBadge role={player.role} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{player.name}</div>
          <div style={{ fontSize: 10, color: 'var(--text3)' }}>{player.team}</div>
        </div>
        {/* Schierability index */}
        <div style={{ textAlign: 'center', width: 52 }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: sc, lineHeight: 1 }}>{idx}</div>
          <div style={{ fontSize: 8, color: sc, fontWeight: 700, letterSpacing: 0.5 }}>{label}</div>
          <div style={{ marginTop: 2 }}><ScoreBar value={idx} color={sc} /></div>
        </div>
        {/* Expected score */}
        <div style={{ textAlign: 'right', width: 40 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text)' }}>⚡{es}</div>
          <div style={{ fontSize: 9, color: 'var(--text3)' }}>mv {player.avgVote}</div>
        </div>
        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {player.news && (
            <button onClick={() => setExpandedId?.(isOpen ? null : player.id)} style={{
              background: isOpen ? sc : 'transparent', border: `1px solid ${sc}`,
              borderRadius: 4, color: isOpen ? '#000' : sc,
              fontSize: 10, fontWeight: 700, padding: '2px 5px', lineHeight: '15px',
            }}>{isOpen ? '▲' : 'ℹ'}</button>
          )}
          {isSelected && <span style={{ color: 'var(--green)', fontSize: 13 }}>✓</span>}
          {onRemove && (
            <button onClick={onRemove} style={{ background: 'none', border: 'none', color: 'var(--text3)', fontSize: 18, padding: 0, lineHeight: 1 }}>×</button>
          )}
        </div>
      </div>
      {isOpen && player.news && (
        <div style={{ padding: '8px 11px', borderTop: `1px solid ${sc}33`, background: 'rgba(0,0,0,0.25)', borderRadius: '0 0 9px 9px' }}>
          <p style={{ margin: 0, fontSize: 11, color: 'var(--text)', lineHeight: 1.55 }}>
            {player.news.replace(/^[🔴🟡✅]\s?/, '')}
          </p>
        </div>
      )}
    </div>
  )
}

// ─── Loading spinner ─────────────────────────────────────────────────
export function Spinner() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '40px 0' }}>
      <div style={{
        width: 32, height: 32, borderRadius: '50%',
        border: '3px solid rgba(16,185,129,0.2)',
        borderTopColor: 'var(--green)',
        animation: 'spin 0.7s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

// ─── No API key warning ──────────────────────────────────────────────
export function ApiKeyBanner() {
  return (
    <div style={{
      background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)',
      borderRadius: 10, padding: '12px 16px', marginBottom: 16,
    }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: '#f59e0b', marginBottom: 4 }}>⚠️ API key non configurata</div>
      <p style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.5 }}>
        Per dati in tempo reale, registrati gratis su{' '}
        <a href="https://www.football-data.org/" target="_blank" rel="noreferrer" style={{ color: 'var(--green)', textDecoration: 'underline' }}>
          football-data.org
        </a>
        {' '}e aggiungi la tua chiave in <code style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 3, padding: '1px 4px' }}>.env</code>{' '}
        come <code style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 3, padding: '1px 4px' }}>VITE_FOOTBALL_API_KEY=tuachiave</code>.
        Nel frattempo usi dati di esempio.
      </p>
    </div>
  )
}

// ─── Section header ──────────────────────────────────────────────────
export function SectionTitle({ children, accent }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
      {accent && <span style={{ fontSize: 18 }}>{accent}</span>}
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, letterSpacing: 1, color: 'var(--text)' }}>
        {children}
      </h2>
    </div>
  )
}
