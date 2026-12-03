import React from 'react'

import { Tile } from './Tile'

type GridProps = {
  board: number[][]
}

export const Grid: React.FC<GridProps> = ({ board }) => {
  return (
    <div
      style={{
        display: 'inline-block',
        background: '#bbada0',
        padding: '8px',
        borderRadius: '8px'
      }}
    >
      {board.map((row, rowIndex) => (
        <div key={rowIndex} style={{ display: 'flex' }}>
          {row.map((cell, colIndex) => (
            <Tile key={colIndex} value={cell} />
          ))}
        </div>
      ))}
    </div>
  )
}