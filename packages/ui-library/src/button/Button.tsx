import React from 'react'

type ButtonVariant = 'primary' | 'secondary'

type ButtonProps = {
  label: string
  onClick?: () => void
  disabled?: boolean
  variant?: ButtonVariant
  size?: 'small' | 'medium' | 'large'
}

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    background: 'linear-gradient(135deg, #ff9ecf 0%, #ffb3d9 100%)',
    color: '#fff',
    boxShadow: '0 4px 15px rgba(255, 158, 207, 0.4)'
  },
  secondary: {
    background: 'linear-gradient(135deg, #b8e6ff 0%, #d4f1ff 100%)',
    color: '#5a4a6a',
    boxShadow: '0 4px 15px rgba(184, 230, 255, 0.4)'
  }
}

const sizeStyles: Record<string, React.CSSProperties> = {
  small: { padding: '8px 16px', fontSize: '14px' },
  medium: { padding: '12px 24px', fontSize: '16px' },
  large: { padding: '16px 32px', fontSize: '18px' }
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  disabled = false,
  variant = 'primary',
  size = 'medium'
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...variantStyles[variant],
        ...sizeStyles[size],
        border: 'none',
        borderRadius: '12px',
        fontWeight: 'bold',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.2s ease',
        fontFamily: 'inherit',
        opacity: disabled ? 0.5 : 1
      }}
    >
      {label}
    </button>
  )
}