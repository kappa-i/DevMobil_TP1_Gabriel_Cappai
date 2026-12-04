import Vector2D from './Vector2D.js';
import { cellToPosition } from '../lib/grid.js';

export default class FlowArrows {

  constructor({ color = 'rgba(59, 47, 47, 0.45)', lengthRatio = 0.35, headRatio = 0.15 } = {}) {
    this.color = color;
    this.lengthRatio = lengthRatio;
    this.headRatio = headRatio;
  }

  draw(ctx, stage, cellSize) {
    ctx.save();
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 1.5;
    stage.getMatrix2D().forEach((row, col) => {
      const nextCell = stage.getNextCell(row, col);
      if (nextCell === false) return;
      const from = cellToPosition({ row, col }, cellSize);
      const to = cellToPosition(nextCell, cellSize);
      this.drawArrow(ctx, from, to, cellSize);
    });
    ctx.restore();
  }

  drawArrow(ctx, from, to, cellSize) {
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    const tip = from.clone().add(Vector2D.fromAngle(angle, cellSize * this.lengthRatio));
    const headSize = cellSize * this.headRatio;
    const leftWing = tip.clone().add(Vector2D.fromAngle(angle + Math.PI * 0.8, headSize));
    const rightWing = tip.clone().add(Vector2D.fromAngle(angle - Math.PI * 0.8, headSize));

    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(tip.x, tip.y);
    ctx.moveTo(leftWing.x, leftWing.y);
    ctx.lineTo(tip.x, tip.y);
    ctx.lineTo(rightWing.x, rightWing.y);
    ctx.stroke();
  }

}
