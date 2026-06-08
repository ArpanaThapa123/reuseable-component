import Card from '../components/Card'
import Badge from '../components/Badge'

const stats = [
  { label: 'Users',   value: '12,483', badge: '+8%',    variant: 'success' },
  { label: 'Revenue', value: '$48.2k', badge: '+12%',   variant: 'success' },
  { label: 'Errors',  value: '14',     badge: 'high',   variant: 'danger'  },
  { label: 'Uptime',  value: '99.9%',  badge: 'stable', variant: 'info'    },
]

export default function Dashboard() {
  return (
    <div style={{ maxWidth: 860, margin: '48px auto', padding: '0 24px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: '#1a1a1a', marginBottom: 8 }}>Dashboard</h1>
      <p style={{ color: '#6b7280', marginBottom: 32, fontSize: 14 }}>Real-time metrics overview</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
        {stats.map((s) => (
          <Card key={s.label}>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#1a1a1a', marginBottom: 8 }}>{s.value}</div>
            <Badge variant={s.variant}>{s.badge}</Badge>
          </Card>
        ))}
      </div>
    </div>
  )
}