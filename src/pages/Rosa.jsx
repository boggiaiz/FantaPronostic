import { useState } from 'react'
import { INITIAL_PLAYERS, ROLE_COLORS, ROLE_LABELS, schierability, schierabilityColor, expectedScore } from '../data.js'
import { PlayerCard, SectionTitle } from '../components/Ui.jsx'

const ROLES = ['ALL','P','D','C','A']

export default function Rosa() {
  const [players, setPlayers]       = useState(INITIAL_PLAYERS)
  const [filterRole, setFilterRole] = useState('ALL')
  const [expandedId, setExpandedId] = useState(null)
  const [sort, setSort]             = useState('idx')

  const filtered = players
    .filter(p => filterRole === 'ALL' || p.role === filterRole)
    .sort((a, b) => {
      if (sort === 'idx')   return schierability(b) - schierability(a)
      if (sort === 'score') return expectedScore(b) - expectedScore(a)
      if (sort === 'vote')  return b.avgVote - a.avgVote
      return 0
    })

  // Stats
  const total    = players.length
  const okCount  = players.filter(p => schierability(p) >= 70).length
  const midCount = players.filter(p => { const s = schierability(p); return s >= 45 && s < 70 }).length
  const badCount = players.filter(p => schierability(p) < 45).length
  const avgIdx   = Math.round(players.reduce((s, p) => s + schierability(p), 0) / total)
  const avgIdx_c = schierabilityColor(avgIdx)

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '24px 16px' }}>
      <SectionTitle accent="👥">Rosa — Dinamo Pinta</SectionTitle>

      {/* Summary stats */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10, marginBottom:20 }}>
        {[
          ['Giocatori',total,       'var(--blue)'],
          ['Idx medio', avgIdx,     avgIdx_c],
          ['Alto (≥70)',okCount,    'var(--green)'],
          ['Basso (<45)',badCount,  'var(--red)'],
        ].map(([l,v,c])=>(
          <div key={l} style={{ background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:12,padding:'12px 14px' }}>
            <div style={{ fontSize:9,color:'var(--text3)',letterSpacing:1,textTransform:'uppercase',marginBottom:4 }}>{l}</div>
            <div style={{ fontFamily:'var(--font-display)',fontSize:28,color:c }}>{v}</div>
          </div>
        ))}
      </div>

      {/* Filters + sort */}
      <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:12 }}>
        <div style={{ display:'flex', gap:5, flex:1 }}>
          {ROLES.map(r=>(
            <button key={r} onClick={()=>setFilterRole(r)} style={{ flex:1,padding:'7px 0',borderRadius:8,border:`1.5px solid ${filterRole===r?(r==='ALL'?'var(--green)':ROLE_COLORS[r]):'var(--border)'}`,background:filterRole===r?(r==='ALL'?'rgba(16,185,129,.1)':(ROLE_COLORS[r]+'22')):'transparent',color:filterRole===r?(r==='ALL'?'var(--green)':ROLE_COLORS[r]):'var(--text3)',fontWeight:700,fontSize:11 }}>
              {r==='ALL'?'Tutti':r}
            </button>
          ))}
        </div>
        <select value={sort} onChange={e=>setSort(e.target.value)} style={{ background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:8,padding:'7px 12px',color:'var(--text)',fontSize:12 }}>
          <option value="idx">Ordina: Schierabilità</option>
          <option value="score">Ordina: E[Score]</option>
          <option value="vote">Ordina: Media voto</option>
        </select>
      </div>

      {/* Legend */}
      <div style={{ display:'flex',gap:14,marginBottom:10 }}>
        {[['≥70 ALTO','var(--green)'],['45–69 MEDIO','var(--yellow)'],['<45 BASSO','var(--red)']].map(([l,c])=>(
          <div key={l} style={{ display:'flex',alignItems:'center',gap:5 }}>
            <div style={{ width:8,height:8,borderRadius:'50%',background:c }}/>
            <span style={{ fontSize:10,color:'var(--text3)' }}>{l}</span>
          </div>
        ))}
      </div>

      {/* Player list */}
      <div style={{ display:'flex',flexDirection:'column',gap:5 }}>
        {filtered.map(p=>(
          <PlayerCard key={p.id} player={p} isSelected={false} expandedId={expandedId} setExpandedId={setExpandedId} onRemove={()=>setPlayers(ps=>ps.filter(x=>x.id!==p.id))}/>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign:'center',padding:'40px 0',color:'var(--text3)',fontSize:14 }}>Nessun giocatore trovato.</div>
      )}
    </div>
  )
}
