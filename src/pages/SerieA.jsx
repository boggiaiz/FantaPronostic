import { useStandings, useResults, useMatches } from '../hooks/useFootball.js'
import { Spinner, ApiKeyBanner, SectionTitle } from '../components/Ui.jsx'

// ─── Mock data shown when no API key ────────────────────────────────
const MOCK_STANDINGS = [
  { position:1,  team:{name:'Napoli'},     playedGames:32, won:22, draw:5, lost:5, goalsFor:61, goalsAgainst:28, points:71 },
  { position:2,  team:{name:'Inter'},      playedGames:31, won:20, draw:6, lost:5, goalsFor:67, goalsAgainst:33, points:66 },
  { position:3,  team:{name:'Atalanta'},   playedGames:32, won:19, draw:7, lost:6, goalsFor:72, goalsAgainst:41, points:64 },
  { position:4,  team:{name:'Juventus'},   playedGames:32, won:18, draw:8, lost:6, goalsFor:54, goalsAgainst:33, points:62 },
  { position:5,  team:{name:'Lazio'},      playedGames:32, won:17, draw:6, lost:9, goalsFor:63, goalsAgainst:50, points:57 },
  { position:6,  team:{name:'Milan'},      playedGames:32, won:16, draw:7, lost:9, goalsFor:56, goalsAgainst:42, points:55 },
  { position:7,  team:{name:'Fiorentina'}, playedGames:32, won:15, draw:8, lost:9, goalsFor:58, goalsAgainst:47, points:53 },
  { position:8,  team:{name:'Bologna'},    playedGames:32, won:14, draw:8, lost:10,goalsFor:52, goalsAgainst:44, points:50 },
  { position:9,  team:{name:'Roma'},       playedGames:32, won:13, draw:9, lost:10,goalsFor:49, goalsAgainst:48, points:48 },
  { position:10, team:{name:'Torino'},     playedGames:32, won:12, draw:9, lost:11,goalsFor:43, goalsAgainst:46, points:45 },
  { position:11, team:{name:'Udinese'},    playedGames:32, won:11, draw:9, lost:12,goalsFor:40, goalsAgainst:48, points:42 },
  { position:12, team:{name:'Genoa'},      playedGames:32, won:10, draw:9, lost:13,goalsFor:38, goalsAgainst:52, points:39 },
  { position:13, team:{name:'Cagliari'},   playedGames:32, won:9,  draw:9, lost:14,goalsFor:36, goalsAgainst:53, points:36 },
  { position:14, team:{name:'Parma'},      playedGames:32, won:8,  draw:9, lost:15,goalsFor:38, goalsAgainst:58, points:33 },
  { position:15, team:{name:'Verona'},     playedGames:32, won:8,  draw:8, lost:16,goalsFor:33, goalsAgainst:58, points:32 },
  { position:16, team:{name:'Lecce'},      playedGames:32, won:7,  draw:9, lost:16,goalsFor:30, goalsAgainst:55, points:30 },
  { position:17, team:{name:'Empoli'},     playedGames:32, won:7,  draw:8, lost:17,goalsFor:28, goalsAgainst:54, points:29 },
  { position:18, team:{name:'Venezia'},    playedGames:32, won:6,  draw:8, lost:18,goalsFor:27, goalsAgainst:60, points:26 },
  { position:19, team:{name:'Monza'},      playedGames:32, won:5,  draw:9, lost:18,goalsFor:29, goalsAgainst:63, points:24 },
  { position:20, team:{name:'Como'},       playedGames:32, won:5,  draw:7, lost:20,goalsFor:28, goalsAgainst:68, points:22 },
]

const MOCK_RESULTS = [
  { id:1, homeTeam:{name:'Napoli'},     awayTeam:{name:'Milan'},      score:{fullTime:{home:2,away:1}}, utcDate:'2026-04-20T18:00:00Z' },
  { id:2, homeTeam:{name:'Inter'},      awayTeam:{name:'Roma'},       score:{fullTime:{home:3,away:1}}, utcDate:'2026-04-20T20:45:00Z' },
  { id:3, homeTeam:{name:'Juventus'},   awayTeam:{name:'Lazio'},      score:{fullTime:{home:1,away:1}}, utcDate:'2026-04-19T18:00:00Z' },
  { id:4, homeTeam:{name:'Fiorentina'}, awayTeam:{name:'Lecce'},      score:{fullTime:{home:1,away:1}}, utcDate:'2026-04-19T15:00:00Z' },
  { id:5, homeTeam:{name:'Atalanta'},   awayTeam:{name:'Torino'},     score:{fullTime:{home:3,away:0}}, utcDate:'2026-04-19T15:00:00Z' },
]

const MOCK_MATCHES = [
  { id:10, homeTeam:{name:'Bologna'},    awayTeam:{name:'Napoli'},   utcDate:'2026-04-26T15:00:00Z' },
  { id:11, homeTeam:{name:'Milan'},      awayTeam:{name:'Juventus'}, utcDate:'2026-04-26T18:00:00Z' },
  { id:12, homeTeam:{name:'Lazio'},      awayTeam:{name:'Inter'},    utcDate:'2026-04-26T20:45:00Z' },
  { id:13, homeTeam:{name:'Roma'},       awayTeam:{name:'Atalanta'}, utcDate:'2026-04-27T15:00:00Z' },
  { id:14, homeTeam:{name:'Udinese'},    awayTeam:{name:'Parma'},    utcDate:'2026-04-27T15:00:00Z' },
]

function fmtDate(str) {
  const d = new Date(str)
  return d.toLocaleDateString('it-IT', { day:'numeric', month:'short' }) + ' ' + d.toLocaleTimeString('it-IT', { hour:'2-digit', minute:'2-digit' })
}

// ─── My teams highlight (teams of players in rosa) ───────────────────
const MY_TEAMS = new Set(['Fio','Int','Cre','Pis','Rom','Par','Udi','Mil','Sas','Gen','Bol','Tor','Laz','Ver'])
const TEAM_FULL = { Fio:'Fiorentina', Int:'Inter', Cre:'Cremonese', Pis:'Pisa', Rom:'Roma', Par:'Parma', Udi:'Udinese', Mil:'Milan', Sas:'Sassuolo', Gen:'Genoa', Bol:'Bologna', Tor:'Torino', Laz:'Lazio', Ver:'Verona' }

function isMyTeam(name) {
  return Object.values(TEAM_FULL).some(t => name?.toLowerCase().includes(t.toLowerCase()))
}

// ─── Components ──────────────────────────────────────────────────────
function MatchCard({ match, showScore }) {
  const ht = match.homeTeam.name
  const at = match.awayTeam.name
  const mine = isMyTeam(ht) || isMyTeam(at)
  return (
    <div style={{ background:mine?'rgba(16,185,129,.06)':'rgba(255,255,255,.02)', border:`1px solid ${mine?'rgba(16,185,129,.2)':'var(--border)'}`, borderRadius:10, padding:'10px 14px', display:'flex', alignItems:'center', gap:10 }}>
      {mine && <span style={{ fontSize:9,color:'var(--green)',fontWeight:800,letterSpacing:1,textTransform:'uppercase',border:'1px solid rgba(16,185,129,.3)',borderRadius:4,padding:'1px 5px',flexShrink:0 }}>★ mia</span>}
      <div style={{ flex:1, display:'flex', alignItems:'center', gap:8 }}>
        <span style={{ fontWeight:700, fontSize:13, color:'var(--text)', flex:1, textAlign:'right' }}>{ht}</span>
        {showScore ? (
          <span style={{ fontFamily:'var(--font-mono)', fontWeight:800, fontSize:16, color:'var(--text)', padding:'2px 10px', background:'rgba(255,255,255,.06)', borderRadius:6 }}>
            {match.score.fullTime.home} – {match.score.fullTime.away}
          </span>
        ) : (
          <span style={{ fontFamily:'var(--font-mono)', fontSize:11, color:'var(--text3)', padding:'2px 8px', background:'rgba(255,255,255,.04)', borderRadius:6 }}>vs</span>
        )}
        <span style={{ fontWeight:700, fontSize:13, color:'var(--text)', flex:1 }}>{at}</span>
      </div>
      {!showScore && <span style={{ fontSize:11, color:'var(--text3)', flexShrink:0 }}>{fmtDate(match.utcDate)}</span>}
    </div>
  )
}

export default function SerieA() {
  const standings = useStandings()
  const results   = useResults()
  const matches   = useMatches()

  const noKey = standings.error === 'no_key'

  const standingsData = noKey ? MOCK_STANDINGS : standings.data
  const resultsData   = noKey ? MOCK_RESULTS   : results.data
  const matchesData   = noKey ? MOCK_MATCHES   : matches.data

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '24px 16px' }}>
      <SectionTitle accent="📊">Serie A</SectionTitle>

      {noKey && <ApiKeyBanner />}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 20 }}>

        {/* Classifica */}
        <div>
          <div style={{ fontFamily:'var(--font-display)',fontSize:18,letterSpacing:1,marginBottom:12 }}>CLASSIFICA</div>
          {standings.loading && !noKey ? <Spinner /> : (
            <div style={{ background:'var(--bg2)',border:'1px solid var(--border)',borderRadius:14,overflow:'hidden' }}>
              <div style={{ display:'grid',gridTemplateColumns:'28px 1fr 30px 30px 30px 40px',gap:6,padding:'8px 14px',borderBottom:'1px solid var(--border)',fontSize:9,color:'var(--text3)',fontWeight:700,letterSpacing:1,textTransform:'uppercase' }}>
                <span>#</span><span>Squadra</span><span style={{textAlign:'center'}}>G</span><span style={{textAlign:'center'}}>W</span><span style={{textAlign:'center'}}>L</span><span style={{textAlign:'center'}}>Pt</span>
              </div>
              {(standingsData || []).map(row => {
                const mine = isMyTeam(row.team.name)
                return (
                  <div key={row.position} style={{ display:'grid',gridTemplateColumns:'28px 1fr 30px 30px 30px 40px',gap:6,padding:'7px 14px',borderBottom:'1px solid rgba(255,255,255,.03)',background:mine?'rgba(16,185,129,.05)':'transparent',alignItems:'center' }}>
                    <span style={{ fontSize:11,color: row.position<=4?'var(--green)':row.position>=18?'var(--red)':'var(--text3)',fontWeight:700,fontFamily:'var(--font-mono)' }}>{row.position}</span>
                    <span style={{ fontSize:12,fontWeight:mine?700:400,color:mine?'var(--green)':'var(--text)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>
                      {mine && '★ '}{row.team.name}
                    </span>
                    <span style={{ fontSize:11,color:'var(--text3)',textAlign:'center' }}>{row.playedGames}</span>
                    <span style={{ fontSize:11,color:'var(--text3)',textAlign:'center' }}>{row.won}</span>
                    <span style={{ fontSize:11,color:'var(--text3)',textAlign:'center' }}>{row.lost}</span>
                    <span style={{ fontSize:12,fontWeight:700,color:'var(--text)',textAlign:'center',fontFamily:'var(--font-mono)' }}>{row.points}</span>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        <div>
          {/* Risultati */}
          <div style={{ fontFamily:'var(--font-display)',fontSize:18,letterSpacing:1,marginBottom:12 }}>ULTIMI RISULTATI</div>
          {results.loading && !noKey ? <Spinner /> : (
            <div style={{ display:'flex',flexDirection:'column',gap:6,marginBottom:20 }}>
              {(resultsData||[]).map(m=><MatchCard key={m.id} match={m} showScore={true}/>)}
            </div>
          )}

          {/* Prossime */}
          <div style={{ fontFamily:'var(--font-display)',fontSize:18,letterSpacing:1,marginBottom:12 }}>PROSSIME PARTITE</div>
          {matches.loading && !noKey ? <Spinner /> : (
            <div style={{ display:'flex',flexDirection:'column',gap:6 }}>
              {(matchesData||[]).map(m=><MatchCard key={m.id} match={m} showScore={false}/>)}
            </div>
          )}
          <div style={{ marginTop:10,fontSize:11,color:'var(--text3)' }}>
            ★ = squadre di giocatori nella tua rosa
          </div>
        </div>
      </div>
    </div>
  )
}
