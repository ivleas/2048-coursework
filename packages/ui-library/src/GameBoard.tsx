import React from 'react'

type GameBoardProps = {
  grid: number[][]
}

const KNOWN_VALUES = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048]

function getFontSize(value: number): string {
  const digits = String(value).length

  if (digits <= 2) {
    return '32px'
  }

  if (digits === 3) {
    return '26px'
  }

  if (digits === 4) {
    return '20px'
  }

  if (digits === 5) {
    return '15px'
  }

  if (digits === 6) {
    return '11px'
  }

  if (digits === 7) {
    return '9px'
  }

  return '8px'
}

export const GameBoard: React.FC<GameBoardProps> = ({ grid }) => {
  return (
    <div className="board">
      {grid.map((row, rowIndex) => (
        <div key={rowIndex} className="row">
          {row.map((cell, colIndex) => {
            const tileClass =
              cell === 0
                ? 'tile tile--empty'
                : KNOWN_VALUES.includes(cell)
                  ? `tile tile--${cell}`
                  : 'tile tile--big'

            return (
              <div
                key={colIndex}
                className={tileClass}
                style={{ fontSize: getFontSize(cell) }}
              >
                {cell > 0 ? cell : ''}
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}