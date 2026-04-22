import { Link } from 'react-router-dom'
import { INITIAL_PLAYERS, schierability, schierabilityColor, bestFormation, expectedScore } from '../data.js'

const ALERTS = INITIAL_PLAYERS.filter(p => p.probPlay < 0.35 && p.news)
const BEST   = bestFormation(INITIAL_PLAYERS)[0]
const SQUAD_SCORE = BEST.lineup.reduce((s, p) => s + expectedScore(p), 0).toFixed(2)

const CARDS = [
  { icon: '🧠', label: 'Modulo consigliato', value: BEST.formation, sub: `E[tot] = ${SQUAD_SCORE}`, to: '/optimizer', color: '#10b981' },
  { icon: '⚠️', label: 'Allerte giornata',   value: ALERTS.length, sub: 'giocatori a rischio', to: '/rosa', color: '#ef4444' },
  { icon: '👥', label: 'Giocatori in rosa',  value: INITIAL_PLAYERS.length, sub: 'Dinamo Pinta', to: '/rosa', color: '#3b82f6' },
]

export default function Home() {
  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '24px 16px' }}>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #0c1a0e 0%, #0a1628 60%, #0c1a0e 100%)',
        border: '1px solid rgba(16,185,129,0.2)',
        borderRadius: 20, padding: '36px 28px', marginBottom: 24,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -40, right: -40, fontSize: 160, opacity: 0.04, pointerEvents: 'none' }}>⚽</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--green)', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 10 }}>
          Fantacalcio · Optimizer
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 52, letterSpacing: 2, lineHeight: 1, marginBottom: 8 }}>
          <span style={{ background: 'linear-gradient(90deg,#10b981,#86efac)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            DINAMO PINTA
          </span>
        </h1>
        <p style={{ fontSize: 15, color: 'var(--text2)', maxWidth: 480, lineHeight: 1.6, marginBottom: 24 }}>
          La tua dashboard fantacalcio con ottimizzatore di formazione, statistiche Serie A in tempo reale e notizie aggiornate sui tuoi giocatori.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/optimizer" style={{
            padding: '11px 22px', borderRadius: 10, fontWeight: 700, fontSize: 14,
            background: 'var(--green)', color: '#000',
          }}>🧠 Apri Optimizer</Link>
          <Link to="/serie-a" style={{
            padding: '11px 22px', borderRadius: 10, fontWeight: 700, fontSize: 14,
            background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border)', color: 'var(--text)',
          }}>📊 Serie A Live</Link>
        </div>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 12, marginBottom: 24 }}>
        {CARDS.map(c => (
          <Link key={c.label} to={c.to} style={{
            background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: 14, padding: '18px 20px',
            display: 'block', transition: 'border-color .2s',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = c.color + '66'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <div style={{ fontSize: 28, marginBottom: 6 }}>{c.icon}</div>
            <div style={{ fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>{c.label}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, color: c.color, letterSpacing: 1 }}>{c.value}</div>
            <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>{c.sub}</div>
          </Link>
        ))}
      </div>

      {/* Alerts */}
      {ALERTS.length > 0 && (
        <div style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 14, padding: '16px 20px', marginBottom: 24 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: '#ef4444', letterSpacing: 1, marginBottom: 12 }}>
            🚨 ALLERTE GIORNATA
          </div>
          {ALERTS.map(p => (
            <div key={p.id} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 8, paddingBottom: 8, borderBottom: '1px solid rgba(239,68,68,0.1)' }}>
              <span style={{ background: '#ef444422', color: '#ef4444', borderRadius: 4, padding: '1px 6px', fontSize: 11, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>{p.role}</span>
              <div>
                <b style={{ color: 'var(--text)', fontSize: 13 }}>{p.name}</b>
                <p style={{ fontSize: 12, color: '#fca5a5', marginTop: 2, lineHeight: 1.4 }}>{p.news.replace(/^[🔴🟡✅]\s?/, '')}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Giornata top picks */}
      <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 20px' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, letterSpacing: 1, marginBottom: 12 }}>
          ⚡ TOP PICKS GIORNATA
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))', gap: 8 }}>
          {BEST.lineup.map(p => {
            const idx = schierability(p)
            const sc  = schierabilityColor(idx)
            return (
              <div key={p.id} style={{ background: 'rgba(255,255,255,0.02)', border: `1px solid ${sc}33`, borderRadius: 10, padding: '10px 12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ background: `${sc}22`, color: sc, fontSize: 9, fontWeight: 800, borderRadius: 3, padding: '1px 5px', fontFamily: 'var(--font-mono)' }}>{p.role}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: sc }}>{idx}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--text)' }}>{p.name}</div>
                <div style={{ fontSize: 10, color: 'var(--text3)' }}>{p.team}</div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
