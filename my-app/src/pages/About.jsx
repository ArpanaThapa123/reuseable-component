import Card from '../components/Card'

export default function About() {
  return (
    <div style={{ maxWidth: 600, margin: '60px auto', padding: '0 24px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: '#1a1a1a', marginBottom: 20 }}>About</h1>
      <Card>
        <p style={{ color: '#6b7280', lineHeight: 1.8, fontSize: 15, margin: 0 }}>
          Built with <strong style={{ color: '#16a34a' }}>React + Vite + React Router v6</strong>.
          Each component lives in its own file under <code style={{ background: '#f0fdf4', padding: '1px 6px', borderRadius: 4, color: '#16a34a' }}>src/components/</code>.
          Add new pages in <code style={{ background: '#f0fdf4', padding: '1px 6px', borderRadius: 4, color: '#16a34a' }}>src/pages/</code> and register a route in <code style={{ background: '#f0fdf4', padding: '1px 6px', borderRadius: 4, color: '#16a34a' }}>App.jsx</code>.
        </p>
      </Card>
    </div>
  )
}