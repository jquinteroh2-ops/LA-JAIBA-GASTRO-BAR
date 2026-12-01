/* ============================================================
   NAVIDAD — se activa sola del 28 de noviembre al 6 de enero.
   Para probarla fuera de temporada: añadir ?navidad=1 a la URL.
   Para apagarla antes de tiempo: cambiar ACTIVA a false.
   ============================================================ */
(function () {
  var ACTIVA = true;

  var hoy = new Date();
  var mes = hoy.getMonth();      // 0 = enero, 11 = diciembre
  var dia = hoy.getDate();
  var enTemporada = (mes === 10 && dia >= 28) || mes === 11 || (mes === 0 && dia <= 6);
  var forzada = /[?&]navidad=1\b/.test(location.search);

  if (!ACTIVA || !(enTemporada || forzada)) return;

  document.documentElement.classList.add('navidad');

  function iniciar() {
    ponerGuirnalda();
    ponerInsignia();
    ponerGorros();
    ponerBolas();
    ponerAcebo();
    ponerCinta();
    ponerNieve();
  }

  /* ---------- Guirnalda de luces bajo la barra superior ---------- */
  function ponerGuirnalda() {
    var cabecera = document.querySelector('#navbar, .menu-header, .reservas-header');
    var g = document.createElement('div');
    g.className = 'xmas-garland';
    g.setAttribute('aria-hidden', 'true');
    var ul = document.createElement('ul');
    for (var i = 0; i < 32; i++) ul.appendChild(document.createElement('li'));
    g.appendChild(ul);

    if (cabecera) {
      if (getComputedStyle(cabecera).position === 'static') cabecera.style.position = 'relative';
      cabecera.appendChild(g);
    } else {
      g.classList.add('is-top');
      document.body.insertBefore(g, document.body.firstChild);
    }
  }

  /* ---------- Insignia "Felices fiestas" en la portada ---------- */
  function ponerInsignia() {
    var contenido = document.querySelector('#hero .hero-content');
    if (!contenido) return;
    var b = document.createElement('div');
    b.className = 'xmas-badge';
    b.innerHTML = '<i class="fa-solid fa-gift" aria-hidden="true"></i> Felices fiestas desde La Jaiba <i class="fa-solid fa-star" aria-hidden="true"></i>';
    contenido.insertBefore(b, contenido.firstChild);
  }

  /* ---------- Gorros de Papá Noel ---------- */
  var GORRO =
    '<svg viewBox="0 0 120 100" aria-hidden="true">' +
      '<path d="M14 80 Q34 18 92 16 Q78 44 104 80 Z" fill="#d4283a"/>' +
      '<path d="M60 22 Q82 18 92 16 Q80 42 96 70 Q72 50 60 22 Z" fill="#a51c2b"/>' +
      '<rect x="4" y="70" width="108" height="22" rx="11" fill="#fff"/>' +
      '<circle cx="94" cy="16" r="11" fill="#fff"/>' +
    '</svg>';

  function ponerGorros() {
    ['.hero-logo', '.menu-logo-wrap', '.whatsapp-float', '.nav-logo'].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (!el) return;
      var h = document.createElement('span');
      h.className = 'xmas-hat';
      h.setAttribute('aria-hidden', 'true');
      h.innerHTML = GORRO;
      el.appendChild(h);
    });
  }

  /* ---------- Bolas colgando en la portada ---------- */
  function ponerBolas() {
    var hero = document.getElementById('hero');
    if (!hero) return;
    var wrap = document.createElement('div');
    wrap.className = 'xmas-ornaments';
    wrap.setAttribute('aria-hidden', 'true');
    // izquierda/derecha, largo del hilo, color, tamaño, retraso
    [
      ['4%',  160, '#d4283a', 42, 0],
      ['94%', 200, '#c8972a', 38, 1.2],
      ['12%', 250, '#1f8a52', 34, 0.6],
      ['86%', 130, '#1ab3d4', 36, 1.8],
      ['20%', 110, '#c8972a', 28, 2.4],
      ['78%', 240, '#d4283a', 30, 0.3]
    ].forEach(function (b) {
      var o = document.createElement('span');
      o.className = 'xmas-ornament';
      o.style.left = b[0];
      o.style.height = b[1] + 'px';
      o.style.setProperty('--c', b[2]);
      o.style.setProperty('--s', b[3] + 'px');
      o.style.animationDelay = '-' + b[4] + 's';
      wrap.appendChild(o);
    });
    hero.appendChild(wrap);
  }

  /* ---------- Acebo en las etiquetas de sección ---------- */
  function ponerAcebo() {
    document.querySelectorAll('.section-label').forEach(function (l) {
      l.insertAdjacentHTML('beforeend',
        '<i class="fa-solid fa-holly-berry xmas-holly" aria-hidden="true"></i>' +
        '<i class="fa-solid fa-leaf xmas-holly" aria-hidden="true"></i>');
    });
  }

  /* ---------- Mensajes navideños en la cinta ---------- */
  function ponerCinta() {
    var t = document.getElementById('ticker');
    if (!t || !t.children.length) return;
    var html =
      '<span class="ticker-item xmas-tick"><span class="dot"><i class="fa-solid fa-tree"></i></span> FELIZ NAVIDAD</span>' +
      '<span class="ticker-item xmas-tick"><span class="dot"><i class="fa-solid fa-champagne-glasses"></i></span> CELEBRA LAS FIESTAS CON NOSOTROS</span>' +
      '<span class="ticker-item xmas-tick"><span class="dot"><i class="fa-solid fa-gifts"></i></span> PRÓSPERO AÑO NUEVO</span>';
    // script.js duplica la cinta para el bucle; se añade en ambas mitades
    var mitad = t.children[Math.floor(t.children.length / 2)];
    mitad.insertAdjacentHTML('beforebegin', html);
    t.insertAdjacentHTML('afterbegin', html);
  }

  /* ---------- Nieve suave ---------- */
  function ponerNieve() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var c = document.createElement('canvas');
    c.id = 'xmas-snow';
    c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var ctx = c.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W, H, copos = [];

    function medir() {
      W = window.innerWidth; H = window.innerHeight;
      c.width = W * dpr; c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function nuevo(arriba) {
      return {
        x: Math.random() * W,
        y: arriba ? -10 : Math.random() * H,
        r: 1 + Math.random() * 2.4,
        v: 0.35 + Math.random() * 0.9,
        fase: Math.random() * Math.PI * 2,
        a: 0.35 + Math.random() * 0.5
      };
    }
    medir();
    var cantidad = W < 600 ? 35 : 70;
    for (var i = 0; i < cantidad; i++) copos.push(nuevo(false));
    window.addEventListener('resize', medir);

    var corriendo = true;
    document.addEventListener('visibilitychange', function () {
      corriendo = !document.hidden;
      if (corriendo) requestAnimationFrame(cuadro);
    });

    function cuadro() {
      if (!corriendo) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < copos.length; i++) {
        var f = copos[i];
        f.fase += 0.01;
        f.y += f.v;
        f.x += Math.sin(f.fase) * 0.4;
        if (f.y > H + 10) copos[i] = f = nuevo(true);
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,' + f.a + ')';
        ctx.fill();
      }
      requestAnimationFrame(cuadro);
    }
    requestAnimationFrame(cuadro);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
