import Tweens from './class/Tweens.js';
import AutomatonWithPathfinding from './class/AutomatonWithPathfinding.js';
import GridCircle from './class/GridCircle.js';
import Destination from './class/Destination.js';
import FlowArrows from './class/FlowArrows.js';
import Vector2D from './class/Vector2D.js';
import { cellToPosition, positionToCell, isSameCell } from './lib/grid.js';

const CELL_SIZE = 30;
const FREE_COLOR = '#e8dcc4';
const WALL_COLOR = '#3b2f2f';
const CIRCLE_COLOR = '#c0392b';
const CIRCLE_SPEED = 0.25;

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function createStage() {
  const stage = new AutomatonWithPathfinding({
    rows: Math.floor(canvas.height / CELL_SIZE),
    cols: Math.floor(canvas.width / CELL_SIZE),
    aliveProbability: 0.55,
    birth: [6, 7, 8],
    survival: [3, 4, 5, 6, 7, 8],
  });
  stage.evolve(8);
  return stage;
}

const tweens = new Tweens();
const flowArrows = new FlowArrows();

let stage = null;
let circle = null;
let destination = null;

function createCircle(cell) {
  return new GridCircle({
    cell,
    stage,
    tweens,
    cellSize: CELL_SIZE,
    speed: CIRCLE_SPEED,
    position: cellToPosition(cell, CELL_SIZE),
    radius: CELL_SIZE * 0.35,
    color: CIRCLE_COLOR,
  });
}

function generateWorld() {
  tweens.deleteAll();
  stage = createStage();
  let startCell = stage.getRandomFreeCell();
  while (startCell === null) {
    stage = createStage();
    startCell = stage.getRandomFreeCell();
  }
  circle = createCircle(startCell);
  destination = null;
}

generateWorld();

function getPointerPosition(event) {
  const rect = canvas.getBoundingClientRect();
  return new Vector2D({
    x: (event.clientX - rect.left) * canvas.width / rect.width,
    y: (event.clientY - rect.top) * canvas.height / rect.height,
  });
}

function isValidDestination(cell) {
  return stage.isInside(cell.row, cell.col) && stage.isFree(cell.row, cell.col);
}

function canCircleReach(cell) {
  if (isSameCell(circle.cell, cell)) return true;
  return stage.getNextCell(circle.cell.row, circle.cell.col) !== false;
}

function chooseDestination(cell) {
  stage.flowFieldTo(cell.row, cell.col);
  destination = new Destination({ cell, isReachable: canCircleReach(cell) });
  if (destination.isReachable) circle.moveToNextCell();
}

canvas.addEventListener('pointerdown', event => {
  if (circle.isMoving()) return;
  const cell = positionToCell(getPointerPosition(event), CELL_SIZE);
  if (!isValidDestination(cell)) return;
  chooseDestination(cell);
});

document.querySelector('#new-stage-button').addEventListener('click', () => {
  generateWorld();
});

MainLoop.setUpdate(dt => {
  tweens.update(dt);
});

MainLoop.setDraw(() => {
  ctx.fillStyle = WALL_COLOR;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  stage.draw(ctx, CELL_SIZE, FREE_COLOR, WALL_COLOR);
  if (destination !== null) {
    flowArrows.draw(ctx, stage, CELL_SIZE);
    destination.draw(ctx, CELL_SIZE);
  }
  circle.draw(ctx);
});

MainLoop.start();
