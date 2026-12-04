import Automaton from './Automaton.js';

export default class AutomatonWithPathfinding extends Automaton {

  isFree(row, col) {
    return this.isAlive(row, col);
  }

  isInside(row, col) {
    return this.matrix.isValidIndex(row, col);
  }

  getFreeCells() {
    const freeCells = [];
    this.matrix.forEach((row, col) => {
      if (this.isFree(row, col)) freeCells.push({ row, col });
    });
    return freeCells;
  }

  getRandomFreeCell() {
    const freeCells = this.getFreeCells();
    if (freeCells.length === 0) return null;

    const index = Math.floor(Math.random() * freeCells.length);
    return freeCells[index];
  }

  getWalkableNeighbors({ row, col }) {
    const neighbors = [];
    for (const [nextRow, nextCol] of this.matrix.getNeighborhoodIndexes(row, col)) {
      if (this.isWalkableMove(row, col, nextRow, nextCol)) {
        neighbors.push({ row: nextRow, col: nextCol });
      }
    }
    return neighbors;
  }

  isWalkableMove(row, col, nextRow, nextCol) {
    if (!this.isFree(nextRow, nextCol)) return false;

    const isDiagonal = nextRow !== row && nextCol !== col;
    if (!isDiagonal) return true;

    return this.isFree(nextRow, col) && this.isFree(row, nextCol);
  }

  initFlowMap() {
    this.flowMap = [];
    for (let row = 0; row < this.rows; row++) {
      this.flowMap[row] = [];
      for (let col = 0; col < this.cols; col++) {
        this.flowMap[row][col] = false;
      }
    }
  }

  flowFieldTo(row, col) {
    this.initFlowMap();
    const frontier = [];
    frontier.push({ row, col });
    this.flowMap[row][col] = { row, col };

    while (frontier.length > 0) {
      const cell = frontier.shift();

      this.getWalkableNeighbors(cell).forEach(next => {
        if (this.flowMap[next.row][next.col] === false) {
          frontier.push(next);
          this.flowMap[next.row][next.col] = cell;
        }
      });
    }
    this.flowMap[row][col] = false;
  }

  getNextCell(row, col) {
    return this.flowMap[row][col];
  }

}
