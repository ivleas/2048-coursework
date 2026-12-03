import React from 'react'

import { useNavigate } from 'react-router-dom'

import { loadHistory } from '../engine'

export const History: React.FC = () => {
  const navigate = useNavigate()
  const records = loadHistory()

  const formatDate = (isoString: string): string => {
    const date = new Date(isoString)

    return date.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="pastel-title">История игр</h1>
        <p className="subtitle">Последние 10 партий</p>
      </header>

      <main className="app-main" style={{ flexDirection: 'column', alignItems: 'center' }}>
        {records.length === 0 ? (
          <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
            <p style={{ fontSize: '18px', color: '#b8a9c9' }}>
              Пока нет сыгранных партий. Начни игру!
            </p>
          </div>
        ) : (
          <div style={{ width: '100%', maxWidth: '600px' }}>
            {records.map((record) => (
              <div
                key={record.id}
                className="card"
                style={{
                  marginBottom: '12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#333' }}>
                    {record.won ? '🏆 Победа!' : '😿 Поражение'}
                  </div>
                  <div style={{ fontSize: '14px', color: '#666' }}>
                    {formatDate(record.date)}
                  </div>
                </div>
                <div
                  style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    color: record.won ? '#ff9ecf' : '#5a4a6a'
                  }}
                >
                  {record.score}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <div style={{ marginTop: '16px', textAlign: 'center' }}>
        <button onClick={() => navigate('/')} className="btn btn--secondary btn--medium">
          На главную
        </button>
      </div>
    </div>
  )
}