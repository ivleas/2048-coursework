import React from 'react'

type ScorePanelProps = {
  score: number
  highScore: number
  onNewGame: () => void
  onUndo: () => void
}

export const ScorePanel: React.FC<ScorePanelProps> = ({
  score,
  highScore,
  onNewGame,
  onUndo
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="card">
        <div className="card__title">Счёт</div>
        <div className="card__content" style={{ fontSize: '2rem', fontWeight: 'bold' }}>
          {score}
        </div>
      </div>

      <div className="card">
        <div className="card__title">Рекорд</div>
        <div className="card__content" style={{ fontSize: '2rem', fontWeight: 'bold' }}>
          {highScore}
        </div>
      </div>

      <button onClick={onUndo} className="btn btn--secondary btn--medium">
        Отменить ход
      </button>

      <button onClick={onNewGame} className="btn btn--primary btn--medium">
        Новая игра
      </button>
    </div>
  )
}