import { cellToPosition } from '../lib/grid.js';

export default class Destination {

  constructor({ cell, isReachable, reachableColor = '#2e86de', unreachableColor = '#e67e22' }) {
    this.cell = cell;
    this.isReachable = isReachable;
    this.reachableColor = reachableColor;
    this.unreachableColor = unreachableColor;
  }

  draw(ctx, cellSize) {
    const center = cellToPosition(this.cell, cellSize);
    const size = cellSize * 0.3;

    ctx.save();
    ctx.lineWidth = 3;
    if (this.isReachable) {
      this.drawRing(ctx, center, size);
    } else {
      this.drawCross(ctx, center, size);
    }
    ctx.restore();
  }

  drawRing(ctx, center, radius) {
    ctx.strokeStyle = this.reachableColor;
    ctx.beginPath();
    ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  drawCross(ctx, center, size) {
    ctx.strokeStyle = this.unreachableColor;
    ctx.beginPath();
    ctx.moveTo(center.x - size, center.y - size);
    ctx.lineTo(center.x + size, center.y + size);
    ctx.moveTo(center.x + size, center.y - size);
    ctx.lineTo(center.x - size, center.y + size);
    ctx.stroke();
  }

}
