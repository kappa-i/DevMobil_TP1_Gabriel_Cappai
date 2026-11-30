import Tweens from './class/Tweens.js';

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const tweens = new Tweens();

MainLoop.setUpdate(dt => {
  tweens.update(dt);
});

MainLoop.setDraw(() => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

MainLoop.start();
