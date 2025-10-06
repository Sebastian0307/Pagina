const botones = document.querySelectorAll('.boton-nav');
const paneles = document.querySelectorAll('.panel');

botones.forEach(btn => {
  btn.addEventListener('click', () => {
    botones.forEach(b => b.classList.remove('activo'));
    btn.classList.add('activo');

    paneles.forEach(p => p.classList.remove('visible'));

    const panelId = btn.getAttribute('data-panel');
    const panel = document.getElementById(panelId);
    panel.classList.add('visible');
  });
});
