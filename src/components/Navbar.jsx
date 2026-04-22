import { NavLink } from 'react-router-dom'

const links = [
  { to: '/',          label: 'Home',       icon: '⚽' },
  { to: '/optimizer', label: 'Optimizer',  icon: '🧠' },
  { to: '/serie-a',   label: 'Serie A',    icon: '📊' },
  { to: '/rosa',      label: 'Rosa',       icon: '👥' },
]

export default function Navbar() {
  return (
    <>
      {/* Desktop top bar */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        height: 56,
        background: 'rgba(6,13,26,0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center',
        padding: '0 24px',
        gap: 8,
      }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, letterSpacing: 2, color: 'var(--green)', marginRight: 'auto' }}>
          ⚽ DINAMO PINTA
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} style={({ isActive }) => ({
              padding: '6px 14px', borderRadius: 8, fontSize: 13, fontWeight: 600,
              border: `1px solid ${isActive ? 'var(--green)' : 'transparent'}`,
              background: isActive ? 'rgba(16,185,129,0.12)' : 'transparent',
              color: isActive ? 'var(--green)' : 'var(--text2)',
              transition: 'all .15s',
            })}>
              {l.icon} {l.label}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Mobile bottom bar */}
      <nav style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100,
        height: 60,
        background: 'rgba(6,13,26,0.96)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-around',
        '@media(minWidth:640px)': { display: 'none' },
      }} className="mobile-nav">
        {links.map(l => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'} style={({ isActive }) => ({
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            padding: '6px 16px', borderRadius: 8,
            color: isActive ? 'var(--green)' : 'var(--text3)',
            fontSize: 10, fontWeight: 600,
          })}>
            <span style={{ fontSize: 20 }}>{l.icon}</span>
            {l.label}
          </NavLink>
        ))}
      </nav>
      <style>{`
        @media(min-width:640px) { .mobile-nav { display: none !important; } }
        @media(max-width:639px) { nav:first-child { display: none !important; } }
      `}</style>
    </>
  )
}
