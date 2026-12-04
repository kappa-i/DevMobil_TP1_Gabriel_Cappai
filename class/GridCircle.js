import Circle from './Circle.js';
import { cellToPosition } from '../lib/grid.js';
import { distance } from '../lib/math.js';

export default class GridCircle extends Circle {

  constructor({ cell, stage, tweens, cellSize, speed = 0.15, ...circleOptions }) {
    super(circleOptions);
    this.cell = cell;
    this.stage = stage;
    this.tweens = tweens;
    this.cellSize = cellSize;
    this.speed = speed;
    this.moveTween = null;
  }

  isMoving() {
    return this.moveTween !== null;
  }

  moveToNextCell() {
    const nextCell = this.stage.getNextCell(this.cell.row, this.cell.col);
    if (nextCell === false) {
      this.moveTween = null;
      return;
    }
    this.moveTween = this.animateTo(nextCell);
  }

  animateTo(nextCell) {
    const start = this.position.clone();
    const end = cellToPosition(nextCell, this.cellSize);
    const duration = distance(start, end) / this.speed;

    return this.tweens.create({
      from: 0,
      to: 1,
      dur: duration,
      ease: 'linear',
      animate: progress => {
        this.position = start.clone().lerp(end, progress);
      },
      onComplete: () => {
        this.cell = nextCell;
        this.moveToNextCell();
      },
    });
  }

}
