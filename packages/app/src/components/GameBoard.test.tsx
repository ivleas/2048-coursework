import React from 'react'

import { GameBoard } from '@my-app/ui-library'
import { render, screen } from '@testing-library/react'

describe('GameBoard', () => {
  it('рендерит поле 4x4', () => {
    const grid: number[][] = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ]

    const { container } = render(<GameBoard grid={grid} />)
    const tiles = container.querySelectorAll('.tile')

    expect(tiles).toHaveLength(16)
  })

  it('отображает числа на плитках', () => {
    const grid: number[][] = [
      [2, 4, 8, 16],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ]

    render(<GameBoard grid={grid} />)

    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('4')).toBeInTheDocument()
    expect(screen.getByText('8')).toBeInTheDocument()
    expect(screen.getByText('16')).toBeInTheDocument()
  })

  it('применяет правильные классы для плиток', () => {
    const grid: number[][] = [
      [2, 0, 2048, 4096],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ]

    const { container } = render(<GameBoard grid={grid} />)

    const tile2 = container.querySelector('.tile--2')
    const tileEmpty = container.querySelector('.tile--empty')
    const tile2048 = container.querySelector('.tile--2048')
    const tileBig = container.querySelector('.tile--big')

    expect(tile2).toBeInTheDocument()
    expect(tileEmpty).toBeInTheDocument()
    expect(tile2048).toBeInTheDocument()
    expect(tileBig).toBeInTheDocument()
  })
})