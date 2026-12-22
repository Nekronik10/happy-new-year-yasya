const $ = id => document.getElementById(id);
let timerId;

function celebrate() {
  clearInterval(timerId);
  $('lock').hidden = true;
  $('hello').hidden = false;

  setTimeout(() => location.replace('main.html' + location.hash), 4000);
}

function tick() {
  const left = TARGET - Date.now();
  if (left <= 0) return celebrate();
  const t = Math.ceil(left / 1000);
  const parts = {d: t / 86400, h: t / 3600 % 24, m: t / 60 % 60, s: t % 60};
  for (const k in parts) $(k).textContent = String(Math.floor(parts[k])).padStart(2, '0');
}


if (TEST) celebrate();
else {
  timerId = setInterval(tick, 250);
  tick();
}
