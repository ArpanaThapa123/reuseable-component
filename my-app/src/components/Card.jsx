export default function Card({ children, style = {} }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.88)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255,255,255,0.6)',
      borderRadius: 14,
      padding: 24,
      boxShadow: '0 4px 24px rgba(0,0,0,0.1)',
      ...style,
    }}>
      {children}
    </div>
  )
}

Card.Header = function CardHeader({ children }) {
  return (
    <div style={{
      borderBottom: '1px solid rgba(0,0,0,0.08)',
      paddingBottom: 14, marginBottom: 16,
      fontWeight: 700, fontSize: 16, color: '#1a1a1a',
    }}>
      {children}
    </div>
  )
}

Card.Footer = function CardFooter({ children }) {
  return (
    <div style={{
      borderTop: '1px solid rgba(0,0,0,0.08)',
      paddingTop: 14, marginTop: 16,
      display: 'flex', gap: 10, justifyContent: 'flex-end',
    }}>
      {children}
    </div>
  )
}