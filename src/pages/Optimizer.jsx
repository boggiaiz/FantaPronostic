import { useState, useMemo } from 'react'
import { INITIAL_PLAYERS, FORMATIONS, ROLE_COLORS, optimizeLineup, bestFormation, expectedScore, schierability, schierabilityColor } from '../data.js'
import { PlayerCard, SectionTitle, ScoreBar } from '../components/Ui.jsx'

// ─── Campo visivo ────────────────────────────────────────────────────
function FieldView({ lineup, formation }) {
  const byRole = { P:[], D:[], C:[], A:[] }
  lineup.forEach(p => byRole[p.role].push(p))
  const total = lineup.reduce((s, p) => s + expectedScore(p), 0)

  return (
    <div style={{
      background: 'linear-gradient(180deg,#14532d,#166534 40%,#15803d 70%,#16a34a)',
      borderRadius: 16, padding: '18px 12px', position: 'relative', minHeight: 380, marginBottom: 20,
    }}>
      <svg style={{ position:'absolute',inset:0,width:'100%',height:'100%',opacity:.12 }} viewBox="0 0 400 380" preserveAspectRatio="none">
        <rect x="8" y="8" width="384" height="364" rx="4" fill="none" stroke="white" strokeWidth="2"/>
        <line x1="8" y1="190" x2="392" y2="190" stroke="white" strokeWidth="1.5"/>
        <circle cx="200" cy="190" r="46" fill="none" stroke="white" strokeWidth="1.5"/>
        <rect x="120" y="8" width="160" height="56" rx="2" fill="none" stroke="white" strokeWidth="1.5"/>
        <rect x="120" y="316" width="160" height="56" rx="2" fill="none" stroke="white" strokeWidth="1.5"/>
      </svg>
      <div style={{ position:'relative',zIndex:1,textAlign:'center',marginBottom:14 }}>
        <span style={{ background:'rgba(0,0,0,.45)',color:'#86efac',fontSize:13,borderRadius:20,padding:'5px 16px',border:'1px solid rgba(134,239,172,.3)',fontFamily:'var(--font-mono)' }}>
          {formation} · E[Tot] = <b>{total.toFixed(2)}</b>
        </span>
      </div>
      {[byRole.A, byRole.C, byRole.D, byRole.P].map((row, ri) => (
        <div key={ri} style={{ display:'flex',justifyContent:'center',gap:8,marginBottom:10,flexWrap:'wrap' }}>
          {row.map(p => {
            const idx = schierability(p)
            const sc  = schierabilityColor(idx)
            return (
              <div key={p.id} style={{ background:'rgba(0,0,0,.52)',border:`2px solid ${ROLE_COLORS[p.role]}`,borderRadius:10,padding:'7px 10px',textAlign:'center',minWidth:68 }}>
                <div style={{ width:30,height:30,borderRadius:'50%',background:ROLE_COLORS[p.role],margin:'0 auto 4px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:9,fontWeight:800,color:'#fff' }}>{p.role}</div>
                <div style={{ fontSize:10,fontWeight:700,color:'#f1f5f9' }}>{p.name.split(' ').slice(-1)[0]}</div>
                <div style={{ fontSize:9,color:sc,fontWeight:700 }}>{idx}</div>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

// ─── Formation ranker ────────────────────────────────────────────────
function FormationRanker({ players, maxPerTeam, current, onSelect }) {
  const results = useMemo(() => bestFormation(players, maxPerTeam), [players, maxPerTeam])
  const top = results[0]

  return (
    <div style={{ background:'rgba(16,185,129,.07)',border:'1px solid rgba(16,185,129,.22)',borderRadius:14,padding:'14px 16px',marginBottom:20 }}>
      <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:14 }}>
        <div>
          <div style={{ fontSize:10,color:'var(--green)',fontWeight:800,letterSpacing:1,textTransform:'uppercase' }}>🏆 Modulo consigliato</div>
          <div style={{ fontFamily:'var(--font-display)',fontSize:32,color:'var(--green2)',letterSpacing:2,marginTop:2 }}>{top.formation}</div>
        </div>
        <div style={{ textAlign:'right' }}>
          <div style={{ fontSize:10,color:'var(--text3)' }}>Punteggio atteso</div>
          <div style={{ fontFamily:'var(--font-display)',fontSize:28,color:'var(--green)' }}>{top.score.toFixed(2)}</div>
        </div>
      </div>
      {results.map((r, i) => {
        const pct    = (r.score / results[0].score) * 100
        const isCurr = r.formation === current
        return (
          <div key={r.formation} onClick={() => onSelect(r.formation)} style={{ cursor:'pointer',display:'flex',alignItems:'center',gap:10,marginBottom:6 }}>
            <div style={{ width:16,fontSize:11,color: i===0 ? '#f59e0b' : 'var(--text3)',fontWeight:700,fontFamily:'var(--font-mono)' }}>{i+1}</div>
            <div style={{ width:46,fontSize:12,fontWeight:700,color: isCurr ? 'var(--green)' : 'var(--text2)',fontFamily:'var(--font-mono)' }}>{r.formation}</div>
            <div style={{ flex:1,height:8,borderRadius:4,background:'rgba(255,255,255,.05)',overflow:'hidden' }}>
              <div style={{ width:`${pct}%`,height:'100%',borderRadius:4,background: i===0 ? 'var(--green)' : isCurr ? 'var(--blue)' : '#1e3a2f',transition:'width .4s' }} />
            </div>
            <div style={{ width:40,fontSize:12,color: isCurr ? 'var(--green)' : 'var(--text3)',textAlign:'right',fontFamily:'var(--font-mono)' }}>{r.score.toFixed(1)}</div>
            {i===0 && <span style={{ fontSize:12,color:'#f59e0b' }}>★</span>}
          </div>
        )
      })}
      {current !== top.formation && (
        <button onClick={() => onSelect(top.formation)} style={{ marginTop:10,width:'100%',padding:'9px 0',borderRadius:8,border:'1px solid var(--green)',background:'rgba(16,185,129,.1)',color:'var(--green)',fontWeight:700,fontSize:13 }}>
          Usa {top.formation} →
        </button>
      )}
    </div>
  )
}

// ─── Add player modal ────────────────────────────────────────────────
function AddModal({ onAdd, onClose }) {
  const [form, setForm] = useState({ name:'',role:'A',team:'',avgVote:6.0,probPlay:0.9,expectedBonus:0.5 })
  const set = (k,v) => setForm(f=>({...f,[k]:v}))
  return (
    <div style={{ position:'fixed',inset:0,background:'rgba(0,0,0,.8)',zIndex:200,display:'flex',alignItems:'center',justifyContent:'center',padding:16 }}>
      <div style={{ background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:16,padding:24,width:'100%',maxWidth:420 }}>
        <div style={{ fontFamily:'var(--font-display)',fontSize:22,marginBottom:18 }}>AGGIUNGI GIOCATORE</div>
        {[['Nome','name'],['Squadra','team']].map(([l,k])=>(
          <div key={k} style={{ marginBottom:12 }}>
            <label style={{ fontSize:11,color:'var(--text3)',display:'block',marginBottom:4 }}>{l}</label>
            <input value={form[k]} onChange={e=>set(k,e.target.value)} style={{ width:'100%',background:'var(--bg3)',border:'1px solid var(--border)',borderRadius:8,padding:'8px 12px',color:'var(--text)',fontSize:13 }}/>
          </div>
        ))}
        <div style={{ marginBottom:12 }}>
          <label style={{ fontSize:11,color:'var(--text3)',display:'block',marginBottom:6 }}>Ruolo</label>
          <div style={{ display:'flex',gap:6 }}>
            {['P','D','C','A'].map(r=>(
              <button key={r} onClick={()=>set('role',r)} style={{ flex:1,padding:'8px 0',borderRadius:8,border:`2px solid ${form.role===r?ROLE_COLORS[r]:'var(--border)'}`,background:form.role===r?ROLE_COLORS[r]+'22':'transparent',color:form.role===r?ROLE_COLORS[r]:'var(--text3)',fontWeight:700 }}>{r}</button>
            ))}
          </div>
        </div>
        {[['Media Voto','avgVote',1,10,0.1],['Prob. Titolare','probPlay',0,1,0.05],['Bonus Attesi','expectedBonus',0,5,0.1]].map(([l,k,mn,mx,st])=>(
          <div key={k} style={{ marginBottom:12 }}>
            <label style={{ fontSize:11,color:'var(--text3)',display:'block',marginBottom:4 }}>{l}: <b style={{color:'var(--text)'}}>{Number(form[k]).toFixed(2)}</b></label>
            <input type="range" min={mn} max={mx} step={st} value={form[k]} onChange={e=>set(k,parseFloat(e.target.value))} />
          </div>
        ))}
        <div style={{ display:'flex',gap:8,marginTop:16 }}>
          <button onClick={onClose} style={{ flex:1,padding:'10px 0',borderRadius:10,border:'1px solid var(--border)',background:'transparent',color:'var(--text3)',fontWeight:600 }}>Annulla</button>
          <button onClick={()=>{if(form.name&&form.team){onAdd({...form,id:Date.now()});onClose()}}} style={{ flex:2,padding:'10px 0',borderRadius:10,border:'none',background:'linear-gradient(135deg,#10b981,#059669)',color:'#fff',fontWeight:800,fontSize:14 }}>Aggiungi</button>
        </div>
      </div>
    </div>
  )
}

// ─── Main optimizer page ─────────────────────────────────────────────
const ROLES = ['ALL','P','D','C','A']

export default function Optimizer() {
  const [players, setPlayers]       = useState(INITIAL_PLAYERS)
  const [formation, setFormation]   = useState('4-3-3')
  const [maxPerTeam, setMaxPerTeam] = useState(3)
  const [filterRole, setFilterRole] = useState('ALL')
  const [expandedId, setExpandedId] = useState(null)
  const [tab, setTab]               = useState('field')
  const [showAdd, setShowAdd]       = useState(false)

  const lineup      = useMemo(() => optimizeLineup(players, formation, maxPerTeam), [players, formation, maxPerTeam])
  const selectedIds = useMemo(() => new Set(lineup.map(p => p.id)), [lineup])
  const filtered    = players.filter(p => filterRole==='ALL' || p.role===filterRole)
  const alerts      = players.filter(p => p.probPlay < 0.35 && p.news)

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '24px 16px' }}>
      <SectionTitle accent="🧠">Lineup Optimizer</SectionTitle>

      {/* Controls */}
      <div style={{ background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:14,padding:'14px 16px',marginBottom:16 }}>
        <div style={{ fontSize:10,color:'var(--text3)',letterSpacing:1,textTransform:'uppercase',marginBottom:8 }}>Modulo</div>
        <div style={{ display:'flex',flexWrap:'wrap',gap:6,marginBottom:12 }}>
          {FORMATIONS.map(f=>(
            <button key={f} onClick={()=>setFormation(f)} style={{ padding:'5px 12px',borderRadius:8,border:`1.5px solid ${formation===f?'var(--green)':'var(--border)'}`,background:formation===f?'rgba(16,185,129,.14)':'transparent',color:formation===f?'var(--green)':'var(--text3)',fontWeight:700,fontSize:12,fontFamily:'var(--font-mono)' }}>{f}</button>
          ))}
        </div>
        <div style={{ fontSize:10,color:'var(--text3)',marginBottom:4 }}>Max giocatori/squadra: <b style={{color:'var(--text)'}}>{maxPerTeam}</b></div>
        <input type="range" min={1} max={6} step={1} value={maxPerTeam} onChange={e=>setMaxPerTeam(parseInt(e.target.value))} style={{ accentColor:'var(--green)' }}/>
      </div>

      {/* Tabs */}
      <div style={{ display:'flex',gap:6,marginBottom:16 }}>
        {[['field','🏟️ Campo'],['roster','📋 Rosa']].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{ flex:1,padding:'10px 0',borderRadius:10,border:`1.5px solid ${tab===k?'var(--green)':'var(--border)'}`,background:tab===k?'rgba(16,185,129,.1)':'transparent',color:tab===k?'var(--green)':'var(--text3)',fontWeight:700,fontSize:14 }}>{l}</button>
        ))}
      </div>

      {tab === 'field' ? (
        <>
          <FormationRanker players={players} maxPerTeam={maxPerTeam} current={formation} onSelect={setFormation} />
          <FieldView lineup={lineup} formation={formation} />
          <div style={{ fontSize:10,color:'var(--text3)',letterSpacing:1,textTransform:'uppercase',marginBottom:8 }}>Formazione ottimale</div>
          <div style={{ display:'flex',flexDirection:'column',gap:5 }}>
            {lineup.map(p=><PlayerCard key={p.id} player={p} isSelected={true} expandedId={expandedId} setExpandedId={setExpandedId}/>)}
          </div>
        </>
      ) : (
        <>
          {alerts.length > 0 && (
            <div style={{ background:'rgba(239,68,68,.07)',border:'1px solid rgba(239,68,68,.2)',borderRadius:11,padding:'10px 14px',marginBottom:12 }}>
              <div style={{ fontSize:10,fontWeight:800,color:'var(--red)',letterSpacing:1,textTransform:'uppercase',marginBottom:6 }}>🚨 Allerte</div>
              {alerts.map(p=>(
                <div key={p.id} style={{ fontSize:11,color:'#fca5a5',marginBottom:3,lineHeight:1.4 }}>
                  <b>{p.name}</b>: {p.news.replace(/^[🔴🟡✅]\s?/,'')}
                </div>
              ))}
            </div>
          )}

          {/* Legend */}
          <div style={{ display:'flex',gap:12,marginBottom:10 }}>
            {[['≥70 ALTO','var(--green)'],['45–69 MEDIO','var(--yellow)'],['<45 BASSO','var(--red)']].map(([l,c])=>(
              <div key={l} style={{ display:'flex',alignItems:'center',gap:5 }}>
                <div style={{ width:8,height:8,borderRadius:'50%',background:c }}/>
                <span style={{ fontSize:10,color:'var(--text3)' }}>{l}</span>
              </div>
            ))}
          </div>

          {/* Role filter */}
          <div style={{ display:'flex',gap:5,marginBottom:10 }}>
            {ROLES.map(r=>(
              <button key={r} onClick={()=>setFilterRole(r)} style={{ flex:1,padding:'7px 0',borderRadius:8,border:`1.5px solid ${filterRole===r?(r==='ALL'?'var(--green)':ROLE_COLORS[r]):'var(--border)'}`,background:filterRole===r?(r==='ALL'?'rgba(16,185,129,.1)':(ROLE_COLORS[r]+'22')):'transparent',color:filterRole===r?(r==='ALL'?'var(--green)':ROLE_COLORS[r]):'var(--text3)',fontWeight:700,fontSize:11 }}>
                {r==='ALL'?'Tutti':r}
              </button>
            ))}
          </div>

          <div style={{ display:'flex',flexDirection:'column',gap:5 }}>
            {filtered.map(p=>(
              <PlayerCard key={p.id} player={p} isSelected={selectedIds.has(p.id)} expandedId={expandedId} setExpandedId={setExpandedId} onRemove={()=>setPlayers(ps=>ps.filter(x=>x.id!==p.id))}/>
            ))}
          </div>

          <button onClick={()=>setShowAdd(true)} style={{ width:'100%',marginTop:12,padding:'12px 0',borderRadius:11,border:'2px dashed rgba(16,185,129,.35)',background:'rgba(16,185,129,.04)',color:'var(--green)',fontWeight:700,fontSize:13 }}>
            + Aggiungi giocatore
          </button>
        </>
      )}

      {showAdd && <AddModal onAdd={p=>setPlayers(ps=>[...ps,p])} onClose={()=>setShowAdd(false)}/>}
    </div>
  )
}
