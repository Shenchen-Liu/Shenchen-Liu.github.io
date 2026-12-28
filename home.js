const theme = document.querySelector('.theme');
const root = document.documentElement;
const scheme = window.matchMedia('(prefers-color-scheme: dark)');

function applyTheme(value) {
  root.dataset.theme = value;
  const label = value === 'dark' ? '切换到浅色' : '切换到深色';
  theme.setAttribute('aria-label', label);
  theme.title = label;
}

let preference;
try { preference = localStorage.getItem('theme'); } catch {}
function followSystem() {
  applyTheme(preference || (scheme.matches ? 'dark' : 'light'));
}
followSystem();
scheme.addListener(followSystem);
theme.addEventListener('click', () => {
  preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(preference);
  try { localStorage.setItem('theme', preference); } catch {}
});
theme.hidden = false;

const toggle = document.querySelector('.switch');
const [station, replay] = document.querySelectorAll('.frames img');
const caption = document.querySelector('figcaption span');
const original = caption.textContent;
toggle.addEventListener('click', () => {
  station.hidden = !station.hidden;
  replay.hidden = !station.hidden;
  caption.textContent = station.hidden ? '脉搏热力图与寸、关、尺波形。' : original;
  toggle.textContent = station.hidden ? '看工作站实拍' : '看脉诊回放';
});
toggle.hidden = false;
