import React, { useCallback, useEffect, useState } from 'react'

import { GameBoard, ScorePanel } from '@my-app/ui-library'
import { useNavigate } from 'react-router-dom'

import {
  addRandomTile,
  canMove,
  checkStatus,
  clearGameState,
  createEmptyBoard,
  loadBestScore,
  loadGameState,
  move,
  saveBestScore,
  saveGameRecord,
  saveGameState,
  type Board,
  type Direction,
  type GameRecord,
  type GameStatus
} from '../engine'

type HistoryEntry = {
  grid: Board
  scoreGained: number
}

export const Game: React.FC = () => {
  const navigate = useNavigate()

  const [grid, setGrid] = useState<Board>(() => {
    const saved = loadGameState()

    return saved?.board ?? addRandomTile(createEmptyBoard())
  })

  const [score, setScore] = useState<number>(() => {
    const saved = loadGameState()

    return saved?.score ?? 0
  })

  const [highScore, setHighScore] = useState<number>(() => loadBestScore())

  const [history, setHistory] = useState<HistoryEntry[]>([])

  const [gameOver, setGameOver] = useState<boolean>(() => {
    const saved = loadGameState()

    return saved?.status === 'lost'
  })

  const [storageWarning, setStorageWarning] = useState<boolean>(false)

  const handleNewGame = useCallback((): void => {
    if (!gameOver) {
      const record: GameRecord = {
        id: Date.now().toString(),
        score,
        date: new Date().toISOString(),
        won: false
      }

      saveGameRecord(record)
    }

    setHistory([])
    setGrid(addRandomTile(createEmptyBoard()))
    setScore(0)
    setGameOver(false)
    clearGameState()
  }, [score, gameOver])

  const handleUndo = useCallback((): void => {
    if (history.length === 0 || gameOver) {
      return
    }

    const lastEntry = history[history.length - 1]

    setHistory((prev) => prev.slice(0, -1))
    setGrid(lastEntry.grid)
    setScore((prev) => Math.max(0, prev - lastEntry.scoreGained))
  }, [history, gameOver])

  const handleMove = useCallback(
    (direction: Direction): void => {
      if (gameOver) {
        return
      }

      const result = move(grid, direction)

      if (result.moved) {
        setHistory((prev) => [
          ...prev,
          { grid: grid.map((row) => [...row]), scoreGained: result.scoreGained }
        ])

        const gridWithNewTile = addRandomTile(result.newBoard)
        const newScore = score + result.scoreGained
        const newHighScore = Math.max(highScore, newScore)
        const status: GameStatus = checkStatus(gridWithNewTile)

        setGrid(gridWithNewTile)
        setScore(newScore)
        setHighScore(newHighScore)

        if (newScore > highScore) {
          saveBestScore(newHighScore)
        }

        const saved = saveGameState({
          board: gridWithNewTile,
          score: newScore,
          bestScore: newHighScore,
          status,
          history: []
        })

        if (!saved) {
          setStorageWarning(true)
        }

        if (status === 'lost') {
          setGameOver(true)
          const record: GameRecord = {
            id: Date.now().toString(),
            score: newScore,
            date: new Date().toISOString(),
            won: false
          }

          saveGameRecord(record)
        }
      }
    },
    [grid, score, highScore, gameOver]
  )

  const handleBack = useCallback((): void => {
    navigate('/')
  }, [navigate])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault()
      }

      if (e.key === 'ArrowLeft') {
        handleMove('left')
      } else if (e.key === 'ArrowRight') {
        handleMove('right')
      } else if (e.key === 'ArrowUp') {
        handleMove('up')
      } else if (e.key === 'ArrowDown') {
        handleMove('down')
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleMove])

  const hasMoves = canMove(grid)

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="pastel-title">2048</h1>
        <p className="subtitle">🐱 ура, играем! 🐱</p>
      </header>

      <main className="app-main">
        <div className="left-panel">
          <ScorePanel
            score={score}
            highScore={highScore}
            onNewGame={handleNewGame}
            onUndo={handleUndo}
          />
        </div>

        <div className="game-area">
          <GameBoard grid={grid} />
          {gameOver && (
            <div className="game-over-overlay">
              <div className="game-over-message">
                <h2>Вы проиграли! 😿</h2>
                <p>Счёт: {score}</p>
                <button onClick={handleNewGame} className="new-game-btn">
                  Новая игра
                </button>
              </div>
            </div>
          )}
          {storageWarning && (
            <div
              style={{
                position: 'absolute',
                bottom: '-40px',
                left: 0,
                right: 0,
                color: '#f65e3b',
                fontSize: '0.9rem'
              }}
            >
              ⚠️ Прогресс не сохраняется (LocalStorage недоступен)
            </div>
          )}
        </div>
      </main>

      <div style={{ marginTop: '16px', textAlign: 'center' }}>
        <button onClick={handleBack}>На главную</button>
      </div>

      {!hasMoves && !gameOver && (
        <p style={{ color: '#f65e3b', marginTop: '16px', textAlign: 'center' }}>
          Нет доступных ходов!
        </p>
      )}
    </div>
  )
}