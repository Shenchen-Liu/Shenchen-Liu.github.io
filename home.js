// The three views are two sides of the original photo pair and a case replay.
const pictures = document.querySelectorAll('.photos img');
const labels = ['患者端 · 数字人与采集设备', '医助端 · 采集监控与复核', '电子病案 · 脉搏热力图与波形'];
const controls = document.querySelector('.controls');
let current = 0;
controls.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  pictures[current].hidden = true;
  current = (current + Number(button.dataset.step) + pictures.length) % pictures.length;
  pictures[current].hidden = false;
  document.querySelector('#view').textContent = labels[current];
  document.querySelector('#count').textContent = (current + 1) + ' / ' + pictures.length;
});
controls.hidden = false;

// An abstract signal landscape, drawn once in a 600 × 410 coordinate system.
const ctx = document.querySelector('canvas').getContext('2d');
ctx.scale(2, 2);
const blue = "#244df0", orange = '#ff6428';
function stroke(x1,y1,x2,y2,color,width=1) {
  ctx.beginPath();
  ctx.moveTo(x1,y1);
  ctx.lineTo(x2,y2);
  ctx.strokeStyle=color;
  ctx.lineWidth=width;
  ctx.stroke();
}
function point(u,v) {
  const bell = (x,y,w,h) => Math.exp(-(((u-x)/w)**2+((v-y)/h)**2));
  const height = 198*bell(.63,.37,.148,.28) + 91*bell(.24,.55,.17,.24)
    + 72*bell(.84,.76,.15,.19) + 19*Math.sin(u*13+v*6)*Math.sin(u*Math.PI);
  return [30+406*u+136*v,154+96*u+108*v-height];
}
for (const [x,y] of [[42,66],[554,66],[42,341],[554,341]]) {
  stroke(x-5,y,x+5,y,'#8091b6');
  stroke(x,y-5,x,y+5,'#8091b6');
}
for (let j=0;j<=68;j++) {
  const v=j/68;
  ctx.beginPath();
  for (let i=0;i<=250;i++) ctx.lineTo(...point(i/250,v));
  ctx.strokeStyle='rgba(36,77,240,'+(.44+.56*v)+')';
  ctx.lineWidth=j%6===0?1.45:.95;
  ctx.stroke();
}
const [x,y] = point(.63,.37);
ctx.setLineDash([3,5]);
stroke(x,y,x,345,orange,1.2);
stroke(x,y,538,y,orange,1.2);
ctx.setLineDash([]);
ctx.fillStyle=orange;
ctx.beginPath();
ctx.arc(x,y,6.5,0,2*Math.PI);
ctx.fill();
ctx.beginPath();
ctx.arc(x,y,12,0,2*Math.PI);
ctx.strokeStyle=orange;
ctx.lineWidth=1;
ctx.stroke();
ctx.fillStyle=blue;
ctx.font='12px monospace';
ctx.fillText('f (x, y)',x+114,y-11);
