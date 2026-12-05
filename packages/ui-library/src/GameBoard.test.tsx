import React from 'react'

import { render, screen } from '@testing-library/react'

import { GameBoard } from './GameBoard'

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

  it('подбирает размер шрифта для чисел разной длины', () => {
    const grid: number[][] = [
      [100, 1000, 10000, 100000],
      [1000000, 10000000, 100000000, 2],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ]

    const { container } = render(<GameBoard grid={grid} />)
    const tiles = container.querySelectorAll('.tile')

    // 3 цифры → 26px
    expect(tiles[0]).toHaveStyle({ fontSize: '26px' })
    // 4 цифры → 20px
    expect(tiles[1]).toHaveStyle({ fontSize: '20px' })
    // 5 цифр → 15px
    expect(tiles[2]).toHaveStyle({ fontSize: '15px' })
    // 6 цифр → 11px
    expect(tiles[3]).toHaveStyle({ fontSize: '11px' })
    // 7 цифр → 9px
    expect(tiles[4]).toHaveStyle({ fontSize: '9px' })
    // 8 цифр → 8px
    expect(tiles[5]).toHaveStyle({ fontSize: '8px' })
    // 9 цифр → 8px (ветка по умолчанию)
    expect(tiles[6]).toHaveStyle({ fontSize: '8px' })
    // 1 цифра → 32px
    expect(tiles[7]).toHaveStyle({ fontSize: '32px' })
  })
})