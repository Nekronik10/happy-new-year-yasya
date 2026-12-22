
const DATE = new Date(2027, 0, 1, 0, 0).getTime();
const TARGET = location.hash === '#soon' ? Date.now() + 10000 : DATE;

const TEST = location.hash === '#test';

for (let i = 0; i < 35; i++) {
  const f = document.createElement('div');
  f.className = 'snow';
  f.textContent = '❄';
  f.style.cssText = `left:${Math.random()*98}vw;font-size:${8+Math.random()*14}px;animation-duration:${6+Math.random()*9}s;animation-delay:-${Math.random()*12}s`;
  document.body.appendChild(f);
}
