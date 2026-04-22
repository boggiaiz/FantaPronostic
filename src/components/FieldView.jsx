import { expectedScore, schierability, sColor } from '../utils/optimizer.js';

const RC = { P:"#f59e0b", D:"#3b82f6", C:"#10b981", A:"#ef4444" };

export default function FieldView({ lineup, formation }) {
  const byRole = { P:[], D:[], C:[], A:[] };
  lineup.forEach(p => byRole[p.role].push(p));
  const total = lineup.reduce((s, p) => s + expectedScore(p), 0);

  return (
    <div style={{ background:'linear-gradient(180deg,#0f3320 0%,#155229 35%,#1a6633 65%,#1d7a3d 100%)',
      borderRadius:16, padding:'18px 10px', position:'relative', minHeight:380, overflow:'hidden' }}>
      {/* Field lines SVG */}
      <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%', opacity:0.12 }}
        viewBox="0 0 360 380" preserveAspectRatio="none">
        <rect x="6" y="6" width="348" height="368" rx="4" fill="none" stroke="white" strokeWidth="2"/>
        <line x1="6" y1="190" x2="354" y2="190" stroke="white" strokeWidth="1.5"/>
        <circle cx="180" cy="190" r="46" fill="none" stroke="white" strokeWidth="1.5"/>
        <rect x="110" y="6" width="140" height="54" rx="2" fill="none" stroke="white" strokeWidth="1.5"/>
        <rect x="110" y="320" width="140" height="54" rx="2" fill="none" stroke="white" strokeWidth="1.5"/>
        <rect x="150" y="6" width="60" height="26" rx="2" fill="none" stroke="white" strokeWidth="1"/>
        <rect x="150" y="348" width="60" height="26" rx="2" fill="none" stroke="white" strokeWidth="1"/>
        <circle cx="180" cy="6" r="3" fill="white" opacity="0.6"/>
        <circle cx="180" cy="374" r="3" fill="white" opacity="0.6"/>
        <circle cx="180" cy="190" r="3" fill="white" opacity="0.6"/>
      </svg>

      <div style={{ position:'relative', zIndex:1, textAlign:'center', marginBottom:14 }}>
        <span style={{ background:'rgba(0,0,0,0.5)', color:'#86efac', fontSize:13, fontWeight:700,
          borderRadius:20, padding:'5px 16px', border:'1px solid rgba(134,239,172,0.25)',
          fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:1 }}>
          {formation} &nbsp;·&nbsp; E[Tot] = <b style={{ color:'#34d399' }}>{total.toFixed(2)}</b>
        </span>
      </div>

      {[byRole.A, byRole.C, byRole.D, byRole.P].map((row, ri) => (
        <div key={ri} style={{ display:'flex', justifyContent:'center', gap:8, marginBottom:ri < 3 ? 10 : 0, flexWrap:'wrap' }}>
          {row.map(p => {
            const idx = schierability(p);
            const sc = sColor(idx);
            return (
              <div key={p.id} style={{ background:'rgba(6,13,26,0.75)', border:`2px solid ${RC[p.role]}`,
                borderRadius:12, padding:'7px 10px', textAlign:'center', minWidth:66, backdropFilter:'blur(4px)' }}>
                <div style={{ width:32, height:32, borderRadius:'50%', background:RC[p.role],
                  margin:'0 auto 4px', display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:10, fontWeight:900, color:'#fff', fontFamily:'monospace' }}>{p.role}</div>
                <div style={{ fontSize:11, fontWeight:700, color:'#f1f5f9', whiteSpace:'nowrap',
                  fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:0.3 }}>
                  {p.name.split(' ').slice(-1)[0]}
                </div>
                <div style={{ fontSize:10, color:sc, fontWeight:700, marginTop:1 }}>{idx}</div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
