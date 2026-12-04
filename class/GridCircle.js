import Circle from './Circle.js';

export default class GridCircle extends Circle {

  constructor({ cell, ...circleOptions }) {
    super(circleOptions);
    this.cell = cell;
  }

}
