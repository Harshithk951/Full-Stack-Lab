function two(n){ return String(n).padStart(2,'0'); }

const el = document.getElementById('time');

function updateClockOnce(){
  const now = new Date();
  const hh = two(now.getHours());
  const mm = two(now.getMinutes());
  const ss = two(now.getSeconds());
  el.textContent = `${hh}.${mm}.${ss}`;
}
updateClockOnce();
const now = new Date();
const msToNextSecond = 1000 - now.getMilliseconds();

setTimeout(() => {
  updateClockOnce();
  setInterval(updateClockOnce, 1000);
}, msToNextSecond);
