import React, { useCallback, useEffect, useRef, useState } from 'react'

import { useNavigate } from 'react-router-dom'

import {
  clearGameState,
  clearHistory,
  loadBestScore,
  saveBestScore
} from '../engine'

export const Settings: React.FC = () => {
  const navigate = useNavigate()
  const [showConfirm, setShowConfirm] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const messageTimer = useRef<number | null>(null)

  const showMessage = useCallback((text: string): void => {
    if (messageTimer.current !== null) {
      window.clearTimeout(messageTimer.current)
    }

    setMessage(text)
    messageTimer.current = window.setTimeout(() => setMessage(null), 2000)
  }, [])

  useEffect(
    () => () => {
      if (messageTimer.current !== null) {
        window.clearTimeout(messageTimer.current)
      }
    },
    []
  )

  const currentBest = loadBestScore()

  const handleResetBestScore = useCallback((): void => {
    saveBestScore(0)
    setShowConfirm(null)
    showMessage('✅ Рекорд сброшен!')
  }, [showMessage])

  const handleClearHistory = useCallback((): void => {
    clearHistory()
    setShowConfirm(null)
    showMessage('✅ История очищена!')
  }, [showMessage])

  const handleClearGame = useCallback((): void => {
    clearGameState()
    setShowConfirm(null)
    showMessage('✅ Прогресс игры очищен!')
  }, [showMessage])

  const handleResetAll = useCallback((): void => {
    saveBestScore(0)
    clearHistory()
    clearGameState()
    setShowConfirm(null)
    showMessage('✅ Все данные сброшены!')
  }, [showMessage])

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="pastel-title">Настройки</h1>
        <p className="subtitle">Управление данными игры</p>
      </header>

      <main className="app-main" style={{ flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: '100%', maxWidth: '600px' }}>
          <div className="card" style={{ marginBottom: '20px' }}>
            <div className="card__title">🏆 Текущий рекорд</div>
            <div
              className="card__content"
              style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff9ecf', textAlign: 'center' }}
            >
              {currentBest}
            </div>
          </div>

          <div className="card" style={{ marginBottom: '20px' }}>
            <div className="card__title">⚠️ Опасная зона</div>
            <div className="card__content" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 'bold' }}>Сбросить рекорд</div>
                  <div style={{ fontSize: '14px', color: '#999' }}>Обнулить лучший счёт</div>
                </div>
                {showConfirm === 'best' ? (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={handleResetBestScore}
                      className="btn btn--primary btn--small"
                    >
                      Да
                    </button>
                    <button
                      onClick={() => setShowConfirm(null)}
                      className="btn btn--secondary btn--small"
                    >
                      Нет
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowConfirm('best')}
                    className="btn btn--secondary btn--small"
                  >
                    Сбросить
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 'bold' }}>Очистить историю</div>
                  <div style={{ fontSize: '14px', color: '#999' }}>Удалить все записи о партиях</div>
                </div>
                {showConfirm === 'history' ? (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={handleClearHistory}
                      className="btn btn--primary btn--small"
                    >
                      Да
                    </button>
                    <button
                      onClick={() => setShowConfirm(null)}
                      className="btn btn--secondary btn--small"
                    >
                      Нет
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowConfirm('history')}
                    className="btn btn--secondary btn--small"
                  >
                    Очистить
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 'bold' }}>Очистить прогресс</div>
                  <div style={{ fontSize: '14px', color: '#999' }}>Сбросить текущую игру</div>
                </div>
                {showConfirm === 'game' ? (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={handleClearGame}
                      className="btn btn--primary btn--small"
                    >
                      Да
                    </button>
                    <button
                      onClick={() => setShowConfirm(null)}
                      className="btn btn--secondary btn--small"
                    >
                      Нет
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowConfirm('game')}
                    className="btn btn--secondary btn--small"
                  >
                    Очистить
                  </button>
                )}
              </div>

              <div
                style={{
                  borderTop: '2px solid #ffe6f0',
                  paddingTop: '12px',
                  marginTop: '12px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 'bold', color: '#ff6ec7' }}>Сбросить всё</div>
                    <div style={{ fontSize: '14px', color: '#999' }}>
                      Удалить все данные игры
                    </div>
                  </div>
                  {showConfirm === 'all' ? (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={handleResetAll}
                        className="btn btn--primary btn--small"
                      >
                        Да
                      </button>
                      <button
                        onClick={() => setShowConfirm(null)}
                        className="btn btn--secondary btn--small"
                      >
                        Нет
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowConfirm('all')}
                      className="btn btn--secondary btn--small"
                    >
                      Сбросить всё
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {message && (
            <div
              className="card"
              style={{
                textAlign: 'center',
                background: '#e0fbec',
                color: '#4a7a62',
                fontWeight: 'bold'
              }}
            >
              {message}
            </div>
          )}
        </div>
      </main>

      <div style={{ marginTop: '16px', textAlign: 'center' }}>
        <button onClick={() => navigate('/')} className="btn btn--secondary btn--medium">
          На главную
        </button>
      </div>
    </div>
  )
}