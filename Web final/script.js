/* ============================================================
   NOVATERRA · script.js
   ------------------------------------------------------------
   1. CONTENIDO    → acá se cambian los textos y las imágenes
   2. HELPERS
   3. RENDER       → arma el HTML de las listas con el contenido
   4. EFECTOS      → destellos, brillo del mouse, tilt, navbar
   5. ANIMACIONES  → GSAP + ScrollTrigger (scroll y parallax)
   6. INICIO
   ============================================================ */


/* 1. CONTENIDO ------------------------------------------------
   Editá los textos acá. En "img" poné la ruta de la imagen real
   (ej: 'img/ilu1.jpg'). Si queda vacío se muestra el placeholder. */

const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';

const CONTENT = {
  marquee: ['Transformarse', 'Sopa Primordial', 'Crisalida', 'Metamorfosis', 'Descubrirse'],

  ilustraciones: [
    { label: 'Alimento autoctono', img: '/img/1.png' },
    { label: 'Sopa Primordial ', img: '/img/2.png' },
    { label: 'Flor Resonante', img: '/img/3.png' },
    { label: 'Estructura Habitacional', img: '/img/4.png' },
    { label: 'Colonia Micelar', img: '/img/5.png' },
    { label: 'Membrana Translúcida', img: '/img/6.png' },
  ],

  activaciones: [
    { tag: 'Activación 01 · Espacio Urbano', titulo: 'Tags y Runas', texto: 'Graffiti con el user de Instagram @renmorphia, runas y tags de representaciones simbólicas de fragmentos de Novaterra y el proceso de renmorphia. ', img: '/img/espacioU.png' },
    { tag: 'Activación 02 · Instagram',titulo: 'Dato Digital', texto: 'Publicaciones que al verse juntas desde la perspectiva del perfil total, revelan el url de la NetArt. ', img: '/img/ig.png' },
    { tag: 'Activación 03 · Net-Art', titulo: 'Material Lúdico', texto: 'Web NetArt renmorphia.net. Con el paso de los días el usuario puede despejar la trama domesca haciendo hover con el mouse, después mover las imágenes para descubrir el mapa que nos va a guiar a la siguiente activación.  ', img: '/img/net.png' },
    { tag: 'Activación 04 · Web', titulo: 'Soporte Digital', texto: 'Web con el mapa de la ciudad de La Plata donde solo de noche y desde ciertos perspectivas se revelan las ubicaciones de la siguiente activación.', img: '/img/web.png' },
    { tag: 'Activación 05 · Afiche y Stickers',titulo: 'Arte Gráfico', texto: 'Si indagamos lo suficiente, dentro del domo, un afiche revela el dia ubicación y hora de la performance. ', img: '/img/poster.png' },
    { tag: 'Activación 06 · Performance',titulo: 'Vestigios: Un camino a Renmorphia', texto: 'La performer, quien personifica a la sopa primordial que nos transforma, va recolectándose y renmorphiandose a si misma desprendiendo su piel y dejándose atrás para descubrirse e invitarnos a hacerlo con ella. ', img: '/img/perfo.png' },
  ],
  
  fragmentos: [
    { titulo: 'Fragmentos', texto: 'En Novaterra, la llegada de la Sopa Primordial generó una red viva que conecta a todas las formas de vida. Esta instalación representa uno de sus rituales colectivos mediante una colonia orgánica inicialmente cerrada en nastia perceptiva, rodeada por cuatro frutos bioluminiscentes. Cuando cuatro personas consumen la totalidad de los frutos, se incorporan simbólicamente a la red, la colonia despierta, se abre y revela el núcleo de Sopa Primordial en su interior. Luego, los participantes arrojan fragmentos biológicos al núcleo guiados por recorridos de luz para observar su potencial transformador, transmitiendo curiosidad, asombro y pertenencia mediante la participación colectiva.', img: '/img/Fragmento.png' },
  ],

  sentidos: [
    // Moodboard · x, y = posición en %  |  w = ancho en %  |  a = proporción ancho/alto (1 = cuadrada, 0.8 = vertical, 1.5 = horizontal)
    //                r = giro en grados  |  z = capa (más alto = queda arriba)
    { nombre: '', img: '/img/mood/1.png', x: 0, y: 2, w: 30, a: 0.8, r: -4, z: 2 },
    { nombre: '', img: '/img/mood/2.png', x: 26, y: 0, w: 24, a: 1, r: 3, z: 3 },
    { nombre: '', img: '/img/mood/3.png', x: 53, y: 3, w: 26, a: 0.75, r: -2, z: 2 },
    { nombre: '', img: '/img/mood/4.png', x: 75, y: 0, w: 25, a: 0.8, r: 5, z: 4 },
    { nombre: '', img: '/img/mood/5.png', x: 6, y: 35, w: 28, a: 1, r: 4, z: 5 },
    { nombre: '', img: '/img/mood/6.png', x: 36, y: 23, w: 30, a: 1.6, r: -3, z: 6 },
    { nombre: '', img: '/img/mood/7.png', x: 66, y: 34, w: 24, a: 0.8, r: 2, z: 3 },
    { nombre: '', img: '/img/mood/8.png', x: 0, y: 66, w: 26, a: 0.75, r: -5, z: 4 },
    { nombre: '', img: '/img/mood/9.png', x: 29, y: 52, w: 29, a: 1, r: 3, z: 7 },
    { nombre: '', img: '/img/mood/10.png', x: 60, y: 64, w: 30, a: 1.5, r: -3, z: 5 },
  ],

  enlaces: [
    { nombre: 'Sitio web', url: 'https://www.renmorphia.lat' },
    { nombre: 'Instagram', url: 'https://www.instagram.com/novaterra.tdm3?gwpx=emtxbWd0MjJxYWcx' },
  ],

  equipo: [
    { nombre: 'Natalia Aguilera', rol: 'Interaccion',          texto: '', img: '/img/Girls/Nat.png'},
    { nombre: 'Luna De Rito', rol: 'Hardware/Software',        texto: '', img: '/img/Girls/Luna.png'},
    { nombre: 'Eliana Garaventa', rol: 'Hardware/Software',   texto: '', img: '/img/Girls/eli.png' },
    { nombre: 'Paula Mendes', rol: 'Identidad Visual/Redes',     texto: '', img: '/img/Girls/Paula.png' },
    { nombre: 'Catalina Rossi', rol: 'Materialidad', texto: '', img: '/img/Girls/Cat.png' },
    { nombre: 'Sofia Gramajo', rol: 'Escenografía',         texto: '', img: '/img/Girls/Sof.png' },
  ],
};


/* 2. HELPERS ------------------------------------------------- */

const $  = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const mouse = { x: -999, y: -999 };

// Caja de imagen: con "img" muestra la foto, sin "img" el placeholder holográfico
const ph = (label, cls = '', img = '') => {
  const style = img ? `style="background:url(${img}) center/cover;animation:none"` : '';
  return `<div class="ph ${cls}" ${style}><span>${label}</span></div>`;
};


/* 3. RENDER -------------------------------------------------- */

function render() {
  // Cinta de palabras (se repite para que el loop sea continuo)
  $('#mq').innerHTML = (CONTENT.marquee.join(' ✦ ') + ' ✦ ').repeat(12);

  // Discurso: cada palabra en un <span> para iluminarla al scrollear
  const speech = $('#speech');
  speech.innerHTML = speech.textContent.split(' ').map((w) => `<span class="w">${w}</span>`).join('');

  $('#gal').innerHTML = CONTENT.ilustraciones.map((i) => ph(i.label, 'tilt', i.img)).join('');

  $('#tl').innerHTML = '<i></i>' + CONTENT.activaciones.map((a) => `
    <div class="card" data-img="${a.img}">
      <div class="tag">${a.tag}</div>
      <h3>${a.titulo}</h3>
      <p>${a.texto}</p>
    </div>`).join('');

  $('#frag').innerHTML = CONTENT.fragmentos.map((f) => `
    <div class="card tilt">
      ${ph('Dispositivo de la muestra', 'wide', f.img)}
      <h3>${f.titulo}</h3>
      <p>${f.texto}</p>
    </div>`).join('');

  // Moodboard: cada foto se posiciona con x, y, w (en %), a (proporción), r (giro) y z (capa)
  $('#sen').innerHTML = CONTENT.sentidos.map((s, i) => `
    <figure class="shot${s.img ? '' : ' empty'}" style="left:${s.x}%;top:${s.y}%;width:${s.w}%;aspect-ratio:${s.a};--r:${s.r}deg;z-index:${s.z};animation-duration:${6 + (i % 4)}s;animation-delay:-${i * 0.9}s">
      ${s.img ? `<img src="${s.img}" alt="${s.nombre}">` : ''}
      <figcaption>${s.nombre}</figcaption>
    </figure>`).join('');

  $('#lnk').innerHTML = CONTENT.enlaces.map((l) => `<a href="${l.url}">${l.nombre} ↗</a>`).join('');

  $('#team').innerHTML = CONTENT.equipo.map((m) => `
    <div class="card tilt">
      <div class="av" ${m.img ? `style="background:url(${m.img}) center/cover;animation:none"` : ''}></div>
      <h3>${m.nombre}</h3>
      <p class="tag" style="margin-top:.4rem">${m.rol}</p>
      <p>${m.texto}</p>
    </div>`).join('');
}


/* 4. EFECTOS ------------------------------------------------- */

// Destellos de fondo (canvas): suben solos, huyen del mouse y reaccionan al scroll
function initSparkles() {
  const cv = $('#fx'), cx = cv.getContext('2d');
  let W, H, scrollVel = 0, lastScroll = 0;

  const resize = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  resize();
  addEventListener('resize', resize);

  const sparks = Array.from({ length: 90 }, () => ({
    x: Math.random() * 2000, y: Math.random() * 2000,
    r: Math.random() * 2 + 0.6,     // tamaño
    v: Math.random() * 0.4 + 0.1,   // velocidad de subida
    h: Math.random() * 110 + 200,   // color (matiz: azul → rosa)
    t: Math.random() * 6,           // fase del parpadeo
  }));

  (function loop() {
    scrollVel += ((scrollY - lastScroll) - scrollVel) * 0.15;
    lastScroll = scrollY;
    cx.clearRect(0, 0, W, H);

    for (const p of sparks) {
      p.y -= p.v + scrollVel * p.r * 0.4;
      p.t += 0.03;
      if (p.y < -10)    { p.y = H + 10; p.x = Math.random() * W; }
      if (p.y > H + 10) p.y = -10;

      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 120) { p.x += dx / d * 2; p.y += dy / d * 2; }

      cx.fillStyle = `hsla(${p.h},100%,75%,${0.4 + Math.sin(p.t) * 0.4})`;
      cx.shadowColor = `hsl(${p.h},100%,70%)`;
      cx.shadowBlur = 12;
      cx.beginPath();
      cx.arc(p.x % W, p.y, p.r, 0, 7);
      cx.fill();
    }
    requestAnimationFrame(loop);
  })();
}

// Guarda la posición del mouse y mueve el halo de luz que lo sigue
function initCursorGlow() {
  addEventListener('pointermove', (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    if (window.gsap) gsap.to('#glow', { x: mouse.x, y: mouse.y, duration: 0.8, ease: 'power3.out' });
  });
}

// Tarjetas con clase "tilt": se inclinan en 3D y brillan según el mouse
function initTilt() {
  $$('.tilt').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', x * 100 + '%');
      el.style.setProperty('--my', y * 100 + '%');
      gsap.to(el, { rotationY: (x - 0.5) * 14, rotationX: (0.5 - y) * 14, transformPerspective: 800, duration: 0.4 });
    });
    el.addEventListener('pointerleave', () =>
      gsap.to(el, { rotationX: 0, rotationY: 0, duration: 0.8, ease: 'elastic.out(1,.5)' }));
  });
}

// Transmedia: al pasar el mouse por una activación aparece su imagen siguiendo el cursor
function initHoverPreview() {
  const peek = document.createElement('div');
  peek.id = 'peek';
  peek.innerHTML = '<img alt="">';
  document.body.appendChild(peek);
  const img = peek.querySelector('img');

  gsap.set(peek, { xPercent: -50, yPercent: -50, scale: 0.6, autoAlpha: 0 });

  // quickTo = seguimiento suave del mouse (la imagen "flota" detrás del cursor)
  const moveX = gsap.quickTo(peek, 'x', { duration: 0.5, ease: 'power3' });
  const moveY = gsap.quickTo(peek, 'y', { duration: 0.5, ease: 'power3' });
  const tilt  = gsap.quickTo(peek, 'rotation', { duration: 0.6, ease: 'power3' });
  let lastX = 0;

  $$('#tl .card').forEach((card) => {
    if (card.dataset.img) new Image().src = card.dataset.img;   // precarga

    card.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch' || !card.dataset.img) return;
      img.src = card.dataset.img;
      gsap.to(peek, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(1.7)' });
    });
    card.addEventListener('pointerleave', () =>
      gsap.to(peek, { autoAlpha: 0, scale: 0.6, duration: 0.3 }));
    card.addEventListener('pointermove', (e) => {
      moveX(e.clientX); moveY(e.clientY);
      tilt(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.4));   // se inclina según la velocidad
      lastX = e.clientX;
    });
  });
}

// Orbes decorativos de fondo (2 por sección) para el parallax
function addSectionOrbs() {
  $$('section:not(#hero)').forEach((section, i) => [0, 1].forEach((k) => {
    const o = document.createElement('div'), size = 70 + Math.random() * 150;
    o.className = 'orb sd';
    o.style.cssText = `width:${size}px;height:${size}px;` +
      `${(i + k) % 2 ? 'right' : 'left'}:${-3 + Math.random() * 8}%;top:${10 + Math.random() * 70}%`;
    o.dataset.s = (k ? -1 : 1) * (120 + Math.random() * 220);   // recorrido del parallax en px
    section.appendChild(o);
  }));
}

// Navbar: aparece al salir del hero, marca la sección actual y tiene menú en celular
function initNavbar() {
  const nav = $('nav');

  $('#bt').onclick = () => nav.classList.toggle('open');
  nav.querySelectorAll('a').forEach((a) => (a.onclick = () => nav.classList.remove('open')));

  const toggleVisibility = () => {
    const inHero = scrollY < innerHeight * 0.85;
    nav.classList.toggle('hide', inHero);
    if (inHero) nav.classList.remove('open');
  };
  addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();

  const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting)
      nav.querySelectorAll('a').forEach((a) => a.classList.toggle('on', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('section[id]').forEach((s) => observer.observe(s));
}


/* 5. ANIMACIONES (GSAP) -------------------------------------- */

// Configuración común de parallax "scrub" (la animación sigue al scroll)
const scrub = (trigger, start = 'top bottom', end = 'bottom top') =>
  ({ trigger, scrub: true, start, end });

// Entrada del título y parallax del hero
function animateHero() {
  const title = $('#title');   // si el hero no tiene título, se saltea esa parte
  const tl = gsap.timeline();

  if (title) {
    title.innerHTML = [...title.textContent].map((c) => `<span>${c}</span>`).join('');
    tl.from('#title span', { y: 120, opacity: 0, rotateX: -90, stagger: 0.07, duration: 1.2, ease: 'back.out(1.6)' });
    // Al scrollear el título se aleja y se desvanece
    gsap.to('#title', { yPercent: 30, opacity: 0, ease: 'none', scrollTrigger: scrub('#hero', 'top top') });
  }
  tl.from('#hero .eyebrow,#hero p,.scroll', { opacity: 0, y: 20, stagger: 0.15, clearProps: 'opacity,transform' }, title ? '-=.6' : 0);

  // Orbes del hero: suben con el scroll y se mueven con el mouse según su profundidad
  gsap.utils.toArray('#hero .orb').forEach((o, i) =>
    gsap.to(o, { y: (i + 1) * -120, scrollTrigger: { ...scrub('#hero', 'top top'), scrub: 1 } }));
  addEventListener('pointermove', (e) =>
    gsap.to('#hero .orb', { x: (i) => (e.clientX / innerWidth - 0.5) * -70 * (i + 1), duration: 1.2, ease: 'power2.out', overwrite: 'auto' }));
}

// Aparición de títulos, tarjetas, discurso y línea de tiempo
function animateReveals() {
  // (el eyebrow del hero se anima en animateHero, por eso se excluye acá)
  $$('section:not(#hero) .eyebrow, h2').forEach((el) =>
    gsap.from(el, { y: 50, opacity: 0, duration: 1, scrollTrigger: { trigger: el, start: 'top 88%' } }));

  ScrollTrigger.batch('.card,.ph,.links a,.sw div', {
    start: 'top 92%',
    onEnter: (batch) => gsap.from(batch, { y: 70, opacity: 0, scale: 0.94, stagger: 0.1, duration: 0.9, ease: 'power3.out', overwrite: true }),
  });

  gsap.to('.w', { opacity: 1, stagger: 0.1, scrollTrigger: { trigger: '#speech', start: 'top 80%', end: 'bottom 45%', scrub: true } });
  gsap.from('.tl i', { scaleY: 0, scrollTrigger: { trigger: '.tl', start: 'top 70%', end: 'bottom 70%', scrub: true } });
}

// Parallax de orbes e imágenes (movimiento corto para que no pisen textos)
function animateParallax() {
  $$('.sd').forEach((o) =>
    gsap.fromTo(o, { y: -o.dataset.s / 2 }, { y: o.dataset.s / 2, ease: 'none', scrollTrigger: scrub(o.parentNode) }));

  // Galería: cada columna se mueve distinto (--py lo lee el CSS de .ph)
  $$('#gal .ph').forEach((el, i) => {
    const a = [16, -16, 0][i % 3];
    gsap.fromTo(el, { '--py': a + 'px' }, { '--py': -a + 'px', ease: 'none', scrollTrigger: scrub(el) });
  });

  $$('#universo .ph,#instalacion .ph').forEach((el) =>
    gsap.fromTo(el, { '--py': '20px' }, { '--py': '-20px', ease: 'none', scrollTrigger: scrub(el) }));
}


// Moodboard: las fotos "caen" una a una al llegar a la sección
function animateMoodboard() {
  gsap.from('.shot', {
    y: 80, scale: 0.7, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'back.out(1.4)',
    scrollTrigger: { trigger: '#sen', start: 'top 80%' },
  });
}


/* 6. INICIO -------------------------------------------------- */

render();
initSparkles();
initCursorGlow();
initNavbar();
addSectionOrbs();

// run() ejecuta cada efecto por separado: si uno falla, los demás siguen funcionando
const run = (fn) => { try { fn(); } catch (err) { console.warn('Falló', fn.name, err); } };

if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);
  run(initTilt);
  run(initHoverPreview);
  run(animateHero);
  run(animateReveals);
  run(animateParallax);
  run(animateMoodboard);
} else {
  // Si GSAP no carga (sin internet), el discurso queda visible igual
  $$('.w').forEach((w) => (w.style.opacity = 1));
}
