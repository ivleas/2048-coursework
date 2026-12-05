import React, { useCallback, useEffect, useRef, useState } from 'react'

import { GameBoard, ScorePanel } from '@my-app/ui-library'
import { useNavigate } from 'react-router-dom'

import {
  addRandomTile,
  canMove,
  checkStatus,
  clearGameState,
  createInitialBoard,
  HistoryStack,
  loadBestScore,
  loadGameState,
  move,
  saveBestScore,
  saveGameRecord,
  saveGameState,
  type Board,
  type Direction,
  type GameState,
  type GameStatus
} from '../engine'

const WINNING_TILE = 2048

function hasWinningTile(board: Board): boolean {
  return board.some((row) => row.includes(WINNING_TILE))
}

export const Game: React.FC = () => {
  const navigate = useNavigate()

  const [savedState] = useState<GameState | null>(loadGameState)

  const savedWon = savedState !== null && hasWinningTile(savedState.board)

  const [grid, setGrid] = useState<Board>(() => savedState?.board ?? createInitialBoard())

  const [score, setScore] = useState<number>(() => savedState?.score ?? 0)

  const [highScore, setHighScore] = useState<number>(() => loadBestScore())

  const [gameOver, setGameOver] = useState<boolean>(
    () => savedState !== null && !savedWon && !canMove(savedState.board)
  )

  const [hasWon, setHasWon] = useState<boolean>(savedWon)

  const [showWin, setShowWin] = useState<boolean>(false)

  const [storageWarning, setStorageWarning] = useState<boolean>(() => {
    try {
      localStorage.setItem('__ls_test__', '1')
      localStorage.removeItem('__ls_test__')

      return false
    } catch {
      return true
    }
  })

  const [history] = useState<HistoryStack>(() => new HistoryStack())

  const recordSavedRef = useRef<boolean>(false)

  const handleNewGame = useCallback((): void => {
    history.clear()
    setGrid(createInitialBoard())
    setScore(0)
    setGameOver(false)
    setHasWon(false)
    setShowWin(false)
    setStorageWarning(false)
    recordSavedRef.current = false
    clearGameState()
  }, [history])

  const handleContinue = useCallback((): void => {
    setShowWin(false)
  }, [])

  const handleUndo = useCallback((): void => {
    if (gameOver) {
      return
    }

    const snapshot = history.pop()

    if (snapshot === undefined) {
      return
    }

    setGrid(snapshot.board)
    setScore(snapshot.score)
    setShowWin(false)
    setHasWon(hasWinningTile(snapshot.board))

    const saved = saveGameState({
      board: snapshot.board,
      score: snapshot.score,
      bestScore: highScore,
      status: 'playing'
    })

    setStorageWarning(!saved)
  }, [history, gameOver, highScore])

  const handleMove = useCallback(
    (direction: Direction): void => {
      if (gameOver || showWin) {
        return
      }

      const result = move(grid, direction)

      if (!result.moved) {
        return
      }

      history.push({ board: grid, score })

      const gridWithNewTile = addRandomTile(result.newBoard)
      const newScore = score + result.scoreGained
      const newHighScore = Math.max(highScore, newScore)
      const wonNow = !hasWon && checkStatus(gridWithNewTile) === 'won'
      const lostNow = !canMove(gridWithNewTile)
      const status: GameStatus = wonNow ? 'won' : lostNow ? 'lost' : 'playing'

      setGrid(gridWithNewTile)
      setScore(newScore)
      setHighScore(newHighScore)

      if (newScore > highScore) {
        saveBestScore(newHighScore)
      }

      if (wonNow && !recordSavedRef.current) {
        setHasWon(true)
        setShowWin(true)
        saveGameRecord({
          id: Date.now().toString(),
          score: newScore,
          date: new Date().toISOString(),
          won: true
        })
        recordSavedRef.current = true
      }

      if (lostNow && !wonNow && !recordSavedRef.current) {
        setGameOver(true)
        saveGameRecord({
          id: Date.now().toString(),
          score: newScore,
          date: new Date().toISOString(),
          won: false
        })
        recordSavedRef.current = true
      }

      const saved = saveGameState({
        board: gridWithNewTile,
        score: newScore,
        bestScore: newHighScore,
        status
      })

      setStorageWarning(!saved)
    },
    [grid, score, highScore, gameOver, hasWon, showWin, history]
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

          {showWin && !gameOver && (
            <div className="game-over-overlay">
              <div className="game-over-message">
                <h2>Вы победили! 🎉</h2>
                <p>Счёт: {score}</p>
                {hasMoves && (
                  <button onClick={handleContinue} className="new-game-btn">
                    Продолжить
                  </button>
                )}
                <button
                  onClick={handleNewGame}
                  className="new-game-btn"
                  style={{ marginTop: '12px' }}
                >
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
        <button onClick={handleBack} className="btn btn--secondary btn--medium">На главную</button>
      </div>

      {!hasMoves && !gameOver && !showWin && (
        <p style={{ color: '#f65e3b', marginTop: '16px', textAlign: 'center' }}>
          Нет доступных ходов!
        </p>
      )}
    </div>
  )
}