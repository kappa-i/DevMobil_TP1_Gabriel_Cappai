import Vector2D from '../class/Vector2D.js';

export function cellToPosition({ row, col }, cellSize) {
  return new Vector2D({
    x: col * cellSize + cellSize / 2,
    y: row * cellSize + cellSize / 2,
  });
}

export function isSameCell(cellA, cellB) {
  return cellA.row === cellB.row && cellA.col === cellB.col;
}

export function positionToCell(position, cellSize) {
  return {
    row: Math.floor(position.y / cellSize),
    col: Math.floor(position.x / cellSize),
  };
}
