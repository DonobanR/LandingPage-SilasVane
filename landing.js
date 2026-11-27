// La landing de SILAS VANE: la linterna de la portada, la barra que toma fondo al bajar, las expresiones del inspector,
// el visor de capturas y la aparición suave de las secciones. Sin librerías.

// La linterna: sigue al puntero sobre la portada. En pantallas táctiles (o sin moverlo) recorre la mansión sola.
const portada = document.querySelector('.portada');
if (portada) {
    let manual = false, t = 0, ultimo = 0;
    const poner = (x, y) => { portada.style.setProperty('--x', `${x}px`); portada.style.setProperty('--y', `${y}px`); };
    portada.addEventListener('pointermove', ev => {
        if (ev.pointerType === 'touch') return;
        manual = true; ultimo = performance.now();
        const r = portada.getBoundingClientRect();
        poner(ev.clientX - r.left, ev.clientY - r.top);
    });
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const recorrer = ahora => {
        if (manual && ahora - ultimo > 4000) manual = false;        // si deja de moverlo un rato, la linterna vuelve a recorrer
        if (!manual && !quieto) {
            t += 0.006;
            const r = portada.getBoundingClientRect();
            poner(r.width * (0.55 + 0.3 * Math.sin(t)), r.height * (0.62 + 0.14 * Math.sin(t * 1.7)));
        }
        requestAnimationFrame(recorrer);
    };
    requestAnimationFrame(recorrer);
}

// La barra superior toma fondo en cuanto se baja
const barra = document.getElementById('barra');
const ajustarBarra = () => barra.classList.toggle('con-fondo', window.scrollY > 40);
window.addEventListener('scroll', ajustarBarra, { passive: true });
ajustarBarra();

// Las seis expresiones del inspector
const retrato = document.getElementById('retrato-silas');
const nombres = { neutral: 'neutral', pensativo: 'pensativo', sonrisa_ironica: 'sonrisa irónica', sorprendido: 'sorprendido', serio: 'serio', satisfecho: 'satisfecho' };
for (const k of Object.keys(nombres)) new Image().src = `img/silas-${k}.png`;           // precargadas: el cambio es instantáneo
document.querySelectorAll('.expresiones button').forEach(boton => {
    boton.addEventListener('click', () => {
        const e = boton.dataset.expresion;
        retrato.src = `img/silas-${e}.png`;
        retrato.alt = `Silas Vane, expresión ${nombres[e]}`;
        document.querySelectorAll('.expresiones button').forEach(b => b.setAttribute('aria-pressed', String(b === boton)));
    });
});

// El visor de capturas
const visor = document.getElementById('visor');
const imagenVisor = visor.querySelector('img'), pieVisor = visor.querySelector('.visor-pie');
document.querySelectorAll('.foto').forEach(foto => {
    foto.addEventListener('click', () => {
        const img = foto.querySelector('img');
        imagenVisor.src = img.src;
        imagenVisor.alt = img.alt;
        pieVisor.textContent = foto.dataset.pie || img.alt;
        visor.showModal();
    });
});
visor.querySelector('.cerrar').addEventListener('click', () => visor.close());
visor.addEventListener('click', ev => { if (ev.target === visor) visor.close(); });

// Las secciones aparecen al llegar a ellas
const aRevelar = document.querySelectorAll('.historia-texto, .historia-retrato, .pilar, .cuarto, .ficha-personaje, .foto, .datos, .controles');
if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver(entradas => {
        for (const e of entradas) if (e.isIntersecting) { e.target.classList.add('visto'); observador.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px' });
    aRevelar.forEach(el => { el.classList.add('revelar'); observador.observe(el); });
}
