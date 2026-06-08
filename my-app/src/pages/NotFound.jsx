import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <div style={{ textAlign: 'center', marginTop: 100 }}>
      <div style={{ fontSize: 64, color: '#232636' }}>404</div>
      <h2 style={{ color: '#eef0f7', margin: '12px 0 24px' }}>Page not found</h2>
      <Button onClick={() => navigate('/')}>← Go Home</Button>
    </div>
  )
}