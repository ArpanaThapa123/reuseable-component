const styles = {
  base: {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    border: 'none', borderRadius: 8, fontWeight: 600,
    cursor: 'pointer', transition: 'all 0.18s',
  },
  sizes: {
    sm: { padding: '6px 14px',  fontSize: 13 },
    md: { padding: '10px 20px', fontSize: 14 },
    lg: { padding: '13px 28px', fontSize: 16 },
  },
  variants: {
    primary:   { background: '#16a34a', color: '#fff' },
    secondary: { background: '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0' },
    ghost:     { background: 'transparent', color: '#16a34a', border: '1px solid #16a34a' },
    danger:    { background: '#fee2e2', color: '#dc2626', border: '1px solid #fca5a5' },
  },
}

export default function Button({ children, variant = 'primary', size = 'md', onClick, disabled = false }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...styles.base,
        ...styles.sizes[size],
        ...styles.variants[variant],
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}
    >
      {children}
    </button>
  )
}