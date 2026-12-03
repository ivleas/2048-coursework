import type { Board } from './types'

export class HistoryStack {
  private stack: Board[] = []

  push(board: Board): void {
    this.stack.push(board.map((row) => [...row]))
  }

  pop(): Board | undefined {
    return this.stack.pop()
  }

  clear(): void {
    this.stack = []
  }

  canUndo(): boolean {
    return this.stack.length > 0
  }
}