import { useState } from 'react';
import { expectedScore, schierability, sColor, sLabel } from '../utils/optimizer.js';

const RC = { P:"#f59e0b", D:"#3b82f6", C:"#10b981", A:"#ef4444" };

export default function PlayerCard({ player, isSelected, onRemove, onEdit, expandedId, setExpandedId }) {
  const es  = expectedScore(player).toFixed(2);
  const idx = schierability(player);
  const sc  = sColor(idx);
  const sl  = sLabel(idx);
  const isOpen = expandedId === player.id;

  const borderCol = isSelected
    ? '#10b981'
    : player.newsType === 'red'  ? 'rgba(239,68,68,0.35)'
    : player.newsType === 'warn' ? 'rgba(245,158,11,0.25)'
    : 'rgba(255,255,255,0.07)';

  const bgCol = isSelected ? 'rgba(16,185,129,0.06)' : 'rgba(255,255,255,0.015)';

  return (
    <div className="fade-in" style={{ borderRadius:10, border:`1px solid ${borderCol}`, background:bgCol, overflow:'hidden' }}>
      <div style={{ padding:'9px 10px', display:'flex', alignItems:'center', gap:8 }}>
        {/* Role */}
        <div style={{ background:RC[player.role], color:'#fff', fontWeight:800, fontSize:10,
          borderRadius:4, padding:'2px 5px', fontFamily:'monospace', flexShrink:0, minWidth:22, textAlign:'center' }}>
          {player.role}
        </div>
        {/* Name */}
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontWeight:700, fontSize:13, color:'#f1f5f9', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis',
            fontFamily:"'Barlow Condensed',sans-serif", letterSpacing:0.3 }}>
            {player.name}
          </div>
          <div style={{ fontSize:10, color:'#64748b', marginTop:1 }}>{player.team}</div>
        </div>
        {/* Schierability */}
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', width:52, flexShrink:0 }}>
          <div style={{ fontSize:15, fontWeight:900, color:sc, lineHeight:1, fontFamily:"'Barlow Condensed',sans-serif" }}>{idx}</div>
          <div style={{ fontSize:8, color:sc, fontWeight:700, letterSpacing:0.8, marginTop:1 }}>{sl}</div>
          <div style={{ width:'100%', height:3, borderRadius:2, background:'rgba(255,255,255,0.06)', marginTop:3 }}>
            <div style={{ width:`${idx}%`, height:'100%', borderRadius:2, background:sc, transition:'width 0.4s' }} />
          </div>
        </div>
        {/* Score */}
        <div style={{ textAlign:'right', flexShrink:0, width:36 }}>
          <div style={{ fontSize:11, color:'#e2e8f0', fontWeight:700 }}>⚡{es}</div>
          <div style={{ fontSize:9, color:'#475569' }}>mv {player.avgVote}</div>
        </div>
        {/* Actions */}
        <div style={{ display:'flex', alignItems:'center', gap:3, flexShrink:0 }}>
          {player.news && (
            <button onClick={() => setExpandedId(isOpen ? null : player.id)}
              style={{ background: isOpen ? sc : 'transparent', border:`1px solid ${sc}`, borderRadius:4,
                color: isOpen ? '#000':'#94a3b8', cursor:'pointer', fontSize:10, fontWeight:700,
                padding:'2px 5px', lineHeight:'15px', transition:'all 0.15s' }}>
              {isOpen ? '▲' : 'ℹ'}
            </button>
          )}
          {isSelected && <span style={{ color:'#10b981', fontSize:13 }}>✓</span>}
          {onEdit && (
            <button onClick={() => onEdit(player)}
              style={{ background:'none', border:'none', color:'#475569', cursor:'pointer', fontSize:13, padding:'0 2px' }}>✏</button>
          )}
          {onRemove && (
            <button onClick={() => onRemove(player.id)}
              style={{ background:'none', border:'none', color:'#334155', cursor:'pointer', fontSize:17, padding:0, lineHeight:1 }}>×</button>
          )}
        </div>
      </div>
      {/* News drawer */}
      {isOpen && player.news && (
        <div style={{ padding:'7px 10px', borderTop:`1px solid ${sc}33`, background:'rgba(0,0,0,0.2)' }}>
          <p style={{ margin:0, fontSize:11, color:'#e2e8f0', lineHeight:1.55 }}>
            {player.news.replace(/^[🔴🟡✅]\s?/,'')}
          </p>
        </div>
      )}
    </div>
  );
}
