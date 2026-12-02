const btn = document.getElementById('btnMenu');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => menu.classList.toggle('abierto'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('abierto')));
