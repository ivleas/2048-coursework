import React from 'react'

import { Button } from '@my-app/ui-library'
import { useNavigate } from 'react-router-dom'

import { loadBestScore, loadHistory } from '../engine'

export const Home: React.FC = () => {
  const navigate = useNavigate()
  const highScore = loadBestScore()
  const totalGames = loadHistory().length

  const handleStart = (): void => {
    navigate('/game')
  }

  const handleHistory = (): void => {
    navigate('/history')
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="pastel-title">2048</h1>
        <p className="subtitle">🐱 ура, играем! 🐱</p>
      </header>

      <main className="app-main" style={{ flexDirection: 'column', alignItems: 'center' }}>
        <div
          style={{
            display: 'flex',
            gap: '20px',
            marginBottom: '30px',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}
        >
          <div className="card" style={{ textAlign: 'center', minWidth: '180px' }}>
            <div className="card__title">🏆 Рекорд</div>
            <div
              className="card__content"
              style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff9ecf' }}
            >
              {highScore}
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center', minWidth: '180px' }}>
            <div className="card__title">🎮 Сыграно партий</div>
            <div
              className="card__content"
              style={{ fontSize: '2rem', fontWeight: 'bold', color: '#b8e6ff' }}
            >
              {totalGames}
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '16px',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}
        >
          <Button
            label="🎮 Начать игру"
            onClick={handleStart}
            variant="primary"
            size="large"
          />
          <Button
            label="📜 История игр"
            onClick={handleHistory}
            variant="secondary"
            size="large"
          />
        </div>

        <div
          className="card"
          style={{
            marginTop: '40px',
            maxWidth: '500px',
            textAlign: 'center'
          }}
        >
          <div className="card__title">Как играть?</div>
          <div className="card__content" style={{ lineHeight: '1.6' }}>
            <p>Используй <strong>стрелки на клавиатуре</strong> или кнопки на экране, чтобы двигать плитки.</p>
            <p>Одинаковые плитки <strong>сливаются</strong> при столкновении.</p>
            <p>Собери плитку <strong>2048</strong>, чтобы победить! 🎉</p>
          </div>
        </div>
      </main>
    </div>
  )
}