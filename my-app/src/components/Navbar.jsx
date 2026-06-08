import { NavLink } from 'react-router-dom'

const links = [
  { to: '/',          label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/about',     label: 'About' },
]

export default function Navbar() {
  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(255,255,255,0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255,255,255,0.5)',
      display: 'flex', alignItems: 'center', gap: 32,
      padding: '0 32px', height: 60,
      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
    }}>
      <span style={{ fontWeight: 800, fontSize: 18, color: '#16a34a', letterSpacing: '-0.02em' }}>
        🌿 MyApp
      </span>
      {links.map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          end
          style={({ isActive }) => ({
            color: isActive ? '#16a34a' : '#6b7280',
            fontWeight: isActive ? 700 : 400,
            textDecoration: 'none', fontSize: 14,
            borderBottom: isActive ? '2px solid #16a34a' : '2px solid transparent',
            paddingBottom: 4,
          })}
        >
          {label}
        </NavLink>
      ))}
    </nav>
  )
}