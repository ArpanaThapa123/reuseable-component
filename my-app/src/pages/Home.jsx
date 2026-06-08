import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'
import Badge from '../components/Badge'
import Modal from '../components/Modal'

export default function Home() {
  const [open, setOpen] = useState(false)
  const [liked, setLiked] = useState(false)
  const navigate = useNavigate()

  return (
    <div style={{ maxWidth: 700, margin: '60px auto', padding: '0 24px' }}>
      <Badge variant="success">Starter Kit</Badge>
      <h1 style={{ fontSize: 40, fontWeight: 800, margin: '16px 0 12px', color: '#ffffff' }}>
        Reusable Components<br />
        <span style={{ color: '#16a34a' }}>+ Routing</span>
      </h1>
      <p style={{ color: '#6b7280', fontSize: 15, marginBottom: 32 }}>
        A clean React starter with components and routing ready to go.
      </p>
      <div style={{ display: 'flex', gap: 12, marginBottom: 48, flexWrap: 'wrap' }}>
        <Button onClick={() => setOpen(true)}>Open Modal</Button>
        <Button variant="secondary" onClick={() => navigate('/dashboard')}>Dashboard</Button>
        <Button variant="ghost" onClick={() => setLiked(!liked)}>
          {liked ? '❤️ Liked' : '🤍 Like'}
        </Button>
        <Button variant="danger" onClick={() => alert('Deleted!')}>Danger</Button>
      </div>

      <Card style={{ maxWidth: 420 }}>
        <Card.Header>Card with slots</Card.Header>
        <p style={{ color: '#6b7280', fontSize: 14, margin: 0 }}>
          A final save, the server gleams,
        A logic built of functional dreams.
        The system breathes, a perfect flow,
        npm run and watch it go!
        </p>
        <Card.Footer>
          <Button variant="ghost" size="sm">Cancel</Button>
          <Button size="sm">Save</Button>
        </Card.Footer>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Example Modal">
        <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 20 }}>
          Click outside or press ESC to close.
        </p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={() => setOpen(false)}>Confirm</Button>
        </div>
      </Modal>
    </div>
  )
}