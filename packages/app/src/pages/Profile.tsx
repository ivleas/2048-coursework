import React from 'react'

import { useNavigate } from 'react-router-dom'

import { loadBestScore, loadHistory } from '../engine'

export const Profile: React.FC = () => {
  const navigate = useNavigate()
  const highScore = loadBestScore()
  const records = loadHistory()

  const totalGames = records.length
  const totalScore = records.reduce((sum, r) => sum + r.score, 0)
  const averageScore = totalGames > 0 ? Math.round(totalScore / totalGames) : 0
  const wins = records.filter((r) => r.won).length
  const losses = totalGames - wins

  const firstGameDate = records.length > 0
    ? new Date(records[records.length - 1].date).toLocaleDateString('ru-RU')
    : '—'

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="pastel-title">Профиль</h1>
        <p className="subtitle">Твоя статистика и рекорды</p>
      </header>

      <main className="app-main" style={{ flexDirection: 'column', alignItems: 'center' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            width: '100%',
            maxWidth: '800px'
          }}
        >
          <div className="card" style={{ textAlign: 'center' }}>
            <div className="card__title">🏆 Лучший счёт</div>
            <div
              className="card__content"
              style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#ff9ecf' }}
            >
              {highScore}
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div className="card__title">🎮 Всего игр</div>
            <div
              className="card__content"
              style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#b8e6ff' }}
            >
              {totalGames}
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div className="card__title">📊 Средний счёт</div>
            <div
              className="card__content"
              style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#e0fbec' }}
            >
              {averageScore}
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div className="card__title">✨ Победы</div>
            <div
              className="card__content"
              style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#ffd700' }}
            >
              {wins}
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div className="card__title">😿 Поражения</div>
            <div
              className="card__content"
              style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#ff9d92' }}
            >
              {losses}
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div className="card__title">📅 Первая игра</div>
            <div
              className="card__content"
              style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#b07cf0' }}
            >
              {firstGameDate}
            </div>
          </div>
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