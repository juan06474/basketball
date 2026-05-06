    function abrir(img) {
    document.getElementById('modal-img').src = img.src;
    document.getElementById('modal').classList.add('abierto');
    }
    function cerrar() {
    document.getElementById('modal').classList.remove('abierto');
    }
    document.getElementById('modal').addEventListener('click', function(e) {
    if (e.target === this) cerrar();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });


    let pos = 0;
    const pista = document.getElementById('pista');
    const total = pista.children.length;

    for (let i = 0; i < total; i++) {
    const p = document.createElement('div');
    p.className = 'punto' + (i === 0 ? ' activo' : '');
    p.onclick = () => irA(i);
    document.getElementById('puntos').appendChild(p);
    }

    function irA(n) {
    pos = (n + total) % total;
    pista.style.transform = `translateX(-${pos * 100}%)`;
    document.querySelectorAll('.punto').forEach((p, i) => {
    p.classList.toggle('activo', i === pos);
    });
}
    function mover(dir) { irA(pos + dir); }