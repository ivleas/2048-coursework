import React from 'react'

type TileProps = {
  value: number
}

const tileColors: Record<number, { background: string; color: string }> = {
  0: { background: '#cdc1b4', color: 'transparent' },
  2: { background: '#eee4da', color: '#776e65' },
  4: { background: '#ede0c8', color: '#776e65' },
  8: { background: '#f2b179', color: '#f9f6f2' },
  16: { background: '#f59563', color: '#f9f6f2' },
  32: { background: '#f67c5f', color: '#f9f6f2' },
  64: { background: '#f65e3b', color: '#f9f6f2' },
  128: { background: '#edcf72', color: '#f9f6f2' },
  256: { background: '#edcc61', color: '#f9f6f2' },
  512: { background: '#edc850', color: '#f9f6f2' },
  1024: { background: '#edc53f', color: '#f9f6f2' },
  2048: { background: '#edc22e', color: '#f9f6f2' }
}

export const Tile: React.FC<TileProps> = ({ value }) => {
  const colors = tileColors[value] || { background: '#3c3a32', color: '#f9f6f2' }
  const fontSize = value >= 1024 ? '2rem' : '2.5rem'

  return (
    <div
      style={{
        width: '80px',
        height: '80px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '4px',
        background: colors.background,
        color: colors.color,
        fontSize,
        fontWeight: 'bold',
        margin: '4px'
      }}
    >
      {value > 0 ? value : ''}
    </div>
  )
}