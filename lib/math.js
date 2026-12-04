export function moduloEuclidian(op1, op2) {
  return ((op1 % op2) + op2) % op2;
}

export function distance(pointA, pointB) {
  return Math.hypot(pointB.x - pointA.x, pointB.y - pointA.y);
}
