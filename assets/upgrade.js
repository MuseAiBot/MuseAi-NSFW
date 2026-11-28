
(() => {
  const gate = document.getElementById('gate');
  const enter = document.getElementById('enterBtn');
  if (enter && gate) enter.addEventListener('click', () => { try { localStorage.setItem('afi-age-ok','1'); } catch(e){} gate.classList.add('hidden'); });
  try { if (localStorage.getItem('afi-age-ok') === '1' && gate) gate.classList.add('hidden'); } catch(e){}
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', () => { document.body.classList.add('nav-activated'); }));
})();
