import Tweens from './class/Tweens.js';
import AutomatonWithPathfinding from './class/AutomatonWithPathfinding.js';

const CELL_SIZE = 30;
const FREE_COLOR = '#e8dcc4';
const WALL_COLOR = '#3b2f2f';

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const stage = new AutomatonWithPathfinding({
  rows: Math.floor(canvas.height / CELL_SIZE),
  cols: Math.floor(canvas.width / CELL_SIZE),
  aliveProbability: 0.55,
  birth: [6, 7, 8],
  survival: [3, 4, 5, 6, 7, 8],
});
stage.evolve(8);

const tweens = new Tweens();

MainLoop.setUpdate(dt => {
  tweens.update(dt);
});

MainLoop.setDraw(() => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stage.draw(ctx, CELL_SIZE, FREE_COLOR, WALL_COLOR);
});

MainLoop.start();
