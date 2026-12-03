export type { Board, CellValue, Direction, GameStatus, GameState, GameRecord } from './types'

export {
  createEmptyBoard,
  cloneBoard,
  addRandomTile,
  createInitialBoard,
  rotateBoard,
  moveLeft,
  move,
  canMove,
  checkStatus
} from './GameEngine'

export { HistoryStack } from './HistoryStack'

export {
  saveGameState,
  loadGameState,
  clearGameState,
  saveBestScore,
  loadBestScore,
  saveGameRecord,
  loadHistory,
  clearHistory
} from './StorageService'