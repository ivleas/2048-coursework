import type { GameRecord, GameState } from './types'

const GAME_STATE_KEY = '2048-game-state'
const BEST_SCORE_KEY = '2048-best-score'
const HISTORY_KEY = '2048-history'
const MAX_HISTORY = 10

export function saveGameState(state: GameState): boolean {
  try {
    localStorage.setItem(GAME_STATE_KEY, JSON.stringify(state))

    return true
  } catch {
    return false
  }
}

export function loadGameState(): GameState | null {
  try {
    const raw = localStorage.getItem(GAME_STATE_KEY)

    if (raw === null) {
      return null
    }

    return JSON.parse(raw) as GameState
  } catch {
    return null
  }
}

export function clearGameState(): void {
  try {
    localStorage.removeItem(GAME_STATE_KEY)
  } catch {
    // хранилище недоступно — работаем без сохранения
  }
}

export function saveBestScore(score: number): void {
  try {
    localStorage.setItem(BEST_SCORE_KEY, score.toString())
  } catch {
    // ignore
  }
}

export function loadBestScore(): number {
  try {
    const raw = localStorage.getItem(BEST_SCORE_KEY)

    if (raw === null) {
      return 0
    }

    return parseInt(raw, 10) || 0
  } catch {
    return 0
  }
}

export function saveGameRecord(record: GameRecord): void {
  try {
    const history = loadHistory()

    history.unshift(record)
    const trimmed = history.slice(0, MAX_HISTORY)

    localStorage.setItem(HISTORY_KEY, JSON.stringify(trimmed))
  } catch {
    // ignore
  }
}

export function loadHistory(): GameRecord[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)

    if (raw === null) {
      return []
    }

    return JSON.parse(raw) as GameRecord[]
  } catch {
    return []
  }
}

export function clearHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY)
  } catch {
    // хранилище недоступно — работать без сохранения
  }
}