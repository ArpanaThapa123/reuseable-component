const colors = {
  default: { bg: '#f3f4f6', color: '#6b7280' },
  success: { bg: '#f0fdf4', color: '#16a34a' },
  warning: { bg: '#fff7ed', color: '#ea580c' },
  danger:  { bg: '#fef2f2', color: '#dc2626' },
  info:    { bg: '#eff6ff', color: '#2563eb' },
}

export default function Badge({ children, variant = 'default' }) {
  const c = colors[variant] ?? colors.default
  return (
    <span style={{
      background: c.bg, color: c.color,
      borderRadius: 999, padding: '3px 10px',
      fontSize: 12, fontWeight: 600,
    }}>
      {children}
    </span>
  )
}