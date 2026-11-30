import Automaton from './Automaton.js';

export default class AutomatonWithPathfinding extends Automaton {

  isFree(row, col) {
    return this.isAlive(row, col);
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

}
