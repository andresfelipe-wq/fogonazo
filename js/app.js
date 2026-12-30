import { quemar } from './quema.js';
import { PLATOS, TERMINOS } from './platos.js';

// Datos del negocio. Con `whatsapp` vacío, WhatsApp pregunta a quién enviar el mensaje (modo demostración).
const NEGOCIO = { whatsapp: '', abre: 12, cierra: 22, cerrado: 1 /* lunes */ };

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const pesos = n => '$' + n.toLocaleString('es-CO');
const enviar = texto => window.open(`https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
const guardado = { leer() { try { return JSON.parse(localStorage.fogonazo) } catch { return [] } }, poner(v) { try { localStorage.fogonazo = JSON.stringify(v) } catch { } } };

/* Rótulos: cada línea se escala para llenar el mismo ancho */
const rotulo = (a, p) => `<span class="a">${a}</span><span class="p">(${p})</span>`;
function ajustar(raiz = document) {
  for (const r of $$('.rotulo', raiz)) {
    const w = r.clientWidth; if (!w) continue;
    r.classList.toggle('acento', /[ÁÉÍÓÚÑáéíóúñ]/.test(r.firstElementChild.textContent));
    for (const s of r.children) { s.style.setProperty('--k', 10); s.style.setProperty('--k', (10 * w / s.getBoundingClientRect().width).toFixed(3)); }
  }
}

/* Portada: la hoja de color se quema al bajar y deja ver la parrilla */
const quieto = matchMedia('(prefers-reduced-motion:reduce)'), lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), suave = x => x * x * (3 - 2 * x);
const portada = $('.portada'), centro = $('.portada .centro'), viva = $('.viva-todo');
const avance = () => quieto.matches ? 0 : lim(-portada.getBoundingClientRect().top / Math.max(1, portada.offsetHeight - innerHeight));
function bajar() { const a = avance(); centro.style.opacity = 1 - lim((a - .3) / .22); centro.inert = a > .45; centro.style.visibility = a > .52 ? 'hidden' : ''; portada.style.setProperty('--v', lim((a - .72) / .14)); }
quemar(portada, $('#fuego'), { rotulo: $('.portada h1 svg'), b: innerWidth > 700 ? 'img/llamas.webp' : 'img/llamas-1000.webp', foco: () => innerWidth > innerHeight ? [.5, .3, 1] : [.62, .5, 1], estado: () => ({ q: .3 + avance() * 1.12, chispas: 1 }) }).catch(() => { });
addEventListener('scroll', bajar, { passive: true }); bajar();

/* Menú móvil */
const nav = $('.nav'), abrirMenu = $('#abrir-menu');
const menu = v => { nav.classList.toggle('abierta', v); abrirMenu.setAttribute('aria-expanded', v); };
abrirMenu.onclick = () => menu(!nav.classList.contains('abierta'));
$$('.nav nav a').forEach(a => a.onclick = () => menu(false));

/* Asa tu carne: mientras se mantiene el botón, la foto cruda se quema y aparece la asada */
const PUNTOS = [
  { d: 0, a: 'Cruda', p: 'Todavía no', x: 'Le falta fuego. Sigue, que apenas está tomando color.' },
  { d: 45, a: 'Azul', p: 'Casi muge', x: 'Sellada por fuera y fría en el centro. Para quien pide la carne sin miedo.' },
  { d: 52, a: 'Medio', p: 'Jugosa', x: 'Roja y tibia por dentro. Suelta jugo apenas la cortas.' },
  { d: 60, a: 'Tres cuartos', p: 'El de la casa', x: 'Centro apenas rosado y corteza bien tostada. Así la servimos si no dices nada.' },
  { d: 69, a: 'Bien asada', p: 'Sin rojo', x: 'Pareja de lado a lado. La sacamos antes de que se seque.' },
  { d: 76, a: 'Carbón', p: 'Te pasaste', x: 'Esta ya no se sirve. Pon otra, que carne hay.' },
];
const asar = $('#asar'), pedirPunto = $('#pedir-punto'), otra = $('#otra'), FRIA = 18, TOPE = 84;
let grados = FRIA, punto = -1, presion = false, destino = null, ultimo = 0, idA = 0, carne = null;
const en = g => PUNTOS.findLastIndex(p => g >= p.d);
quemar($('.asador'), $('#carne'), { a: innerWidth > 700 ? 'img/cruda.webp' : 'img/cruda-1000.webp', b: innerWidth > 700 ? 'img/asada.webp' : 'img/asada-1000.webp', foco: [.32, .5, 1], estado: () => ({ q: grados < 23 ? 0 : (grados - 23) / 42 + lim((grados - 62) / 8) * .7, chispas: presion || destino !== null ? 1 : .12, tueste: lim((grados - 64) / 12) + lim((grados - 75) / 8) }) }).then(c => { carne = c; }).catch(() => { });
function pintarPunto() {
  $('#grados').textContent = Math.round(grados) + '°'; const n = grados > FRIA + 3 ? en(grados) : -1;
  if (n !== punto) { punto = n; $('#punto-rotulo').innerHTML = n < 0 ? rotulo('Ásala', 'Tú mandas') : rotulo(PUNTOS[n].a, PUNTOS[n].p); $('#punto-texto').textContent = n < 0 ? 'Mantén presionado el botón y la carne se asa. Suéltala cuando esté como te gusta.' : PUNTOS[n].x; ajustar($('.mando')); }
  if (!carne) { const im = $('.mesa img'), v = grados > 40 ? 'asada' : 'cruda'; if (!im.src.includes(v)) { im.removeAttribute('srcset'); im.src = `img/${v}.webp`; } }
  const quieta = !presion && destino === null; pedirPunto.hidden = !(quieta && n >= 1 && n <= 4); otra.hidden = !(quieta && n >= 0); asar.hidden = quieta && n === 5;
  asar.textContent = presion ? 'Suéltala en tu punto' : n < 0 ? 'Mantén para asar' : 'Un poco más';
  $$('#atajos button').forEach((b, i) => b.setAttribute('aria-pressed', i + 1 === n));
}
function fuego(ahora) {
  idA = 0; const dt = Math.min(.05, (ahora - ultimo) / 1000 || 0); ultimo = ahora;
  if (presion) grados += dt * (grados < 44 ? 14 : 7); else if (destino !== null) { grados += Math.sign(destino - grados) * Math.min(Math.abs(destino - grados), dt * 30); if (grados === destino) destino = null; }
  if (grados >= TOPE) { grados = TOPE; soltar(); }
  pintarPunto(); if (quieto.matches) carne?.pintar(); if (presion || destino !== null) idA = requestAnimationFrame(fuego); else avisar();
}
const andar = () => { if (!idA) { ultimo = performance.now(); idA = requestAnimationFrame(fuego); } };
const avisar = () => { $('#punto-aviso').textContent = punto < 0 ? '' : `${PUNTOS[punto].a}, ${Math.round(grados)} grados. ${PUNTOS[punto].x}`; };
function prender() { if (presion || grados >= TOPE) return; destino = null; presion = true; $('.asador').classList.add('ardiendo'); andar(); }
function soltar() { if (!presion) return; presion = false; $('.asador').classList.remove('ardiendo'); pintarPunto(); }
function ir(g) { presion = false; destino = g; if (quieto.matches) { grados = g; destino = null; pintarPunto(); carne?.pintar(); avisar(); } else andar(); }
asar.addEventListener('pointerdown', e => { if (e.button) return; try { asar.setPointerCapture(e.pointerId); } catch { } prender(); });
$('.mesa').addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.button) { e.preventDefault(); prender(); } });
for (const ev of ['pointerup', 'pointercancel', 'blur']) addEventListener(ev, soltar);
asar.addEventListener('contextmenu', e => e.preventDefault());
asar.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); prender(); } }); asar.addEventListener('keyup', soltar);
asar.addEventListener('click', e => { if (!e.detail && !presion) ir(PUNTOS[Math.min(4, Math.max(1, punto + 1))].d + 3); }); // lectores de pantalla: cada toque sube un punto
$('#atajos').innerHTML = ['Azul', 'Medio', 'Tres cuartos', 'Bien asada'].map(t => `<button aria-pressed="false">${t}</button>`).join('');
$$('#atajos button').forEach((b, i) => b.onclick = () => ir(PUNTOS[i + 1].d + 3));
otra.onclick = () => { ir(FRIA); if (!quieto.matches) grados = Math.min(grados, 56); asar.hidden = false; asar.focus({ preventScroll: true }); };
pedirPunto.onclick = () => { agregar('churrasco', punto - 1); abrirBolsa(); };

/* Carta: tajadas de foto; la que se toca se abre */
const cartaUl = $('.tajadas');
cartaUl.innerHTML = PLATOS.map((d, i) => `<li class="tajada${i ? '' : ' abierta'}" style="--y:${d.y}%"><img src="img/${d.id}.webp" srcset="img/${d.id}-800.webp 800w, img/${d.id}.webp 1600w" sizes="(max-width:760px) 130vw, 100vw" width="1600" height="1067" loading="lazy" alt="${d.alt}"><h3 class="rotulo">${rotulo(d.a, d.p)}</h3><p>${d.texto}</p><div class="pie"><span class="precio">${pesos(d.precio)}</span><button class="btn" data-id="${d.id}" aria-label="Agregar ${d.a} (${d.p}) al pedido">Agregar</button></div></li>`).join('');
const abrirTajada = li => { if (li && !li.classList.contains('abierta')) { $$('.tajada.abierta').forEach(x => x.classList.remove('abierta')); li.classList.add('abierta'); } };
cartaUl.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') abrirTajada(e.target.closest('.tajada')); });
cartaUl.addEventListener('focusin', e => abrirTajada(e.target.closest('.tajada')));
cartaUl.onclick = e => {
  const b = e.target.closest('[data-id]'); if (!b) return abrirTajada(e.target.closest('.tajada'));
  agregar(b.dataset.id); b.textContent = 'Al fuego'; clearTimeout(b.r); b.r = setTimeout(() => b.textContent = 'Agregar', 1100);
};

/* Pedido */
const bolsa = $('.bolsa');
let pedido = guardado.leer().filter?.(l => PLATOS.some(p => p.id === l.id) && l.n > 0) ?? [];
const plato = id => PLATOS.find(p => p.id === id);
function agregar(id, t = 2) {
  const term = plato(id).termino ? t : null, l = pedido.find(l => l.id === id && l.t === term);
  l ? l.n++ : pedido.push({ id, t: term, n: 1 });
  pintarBolsa(); const c = $('.cuenta'); c.classList.remove('salta'); void c.offsetWidth; c.classList.add('salta');
  $('#aviso').textContent = `${plato(id).a} agregado al pedido`;
}
function pintarBolsa() {
  guardado.poner(pedido);
  const n = pedido.reduce((s, l) => s + l.n, 0);
  $('.cuenta').textContent = n; $('.cuenta').hidden = !n;
  $('#total').textContent = pesos(pedido.reduce((s, l) => s + l.n * plato(l.id).precio, 0));
  $('#con-pedido').hidden = $('.bolsa .abajo').hidden = !n; $('.vacia').hidden = !!n;
  $('.bolsa ul').innerHTML = pedido.map((l, i) => { const d = plato(l.id); return `<li><strong>${d.a} (${d.p})</strong><span class="val">${pesos(d.precio * l.n)}</span>${l.t === null ? '' : `<select data-i="${i}" aria-label="Término de la carne">${TERMINOS.map((t, j) => `<option value="${j}"${j === l.t ? ' selected' : ''}>${t}</option>`).join('')}</select>`}<div class="pasos"><button data-i="${i}" data-s="-1" aria-label="Quitar uno">−</button><span>${l.n}</span><button data-i="${i}" data-s="1" aria-label="Agregar uno">+</button></div></li>`; }).join('');
}
$('.bolsa ul').onclick = e => {
  const b = e.target.closest('[data-s]'); if (!b) return;
  const { i, s } = b.dataset; pedido[i].n += +s; if (!pedido[i].n) pedido.splice(i, 1); pintarBolsa();
  ($(`[data-i="${i}"][data-s="${s}"]`, bolsa) || $('.cerrar')).focus();
};
$('.bolsa ul').onchange = e => {
  const i = +e.target.dataset.i, t = +e.target.value, igual = pedido.findIndex((l, j) => j !== i && l.id === pedido[i].id && l.t === t);
  if (igual < 0) pedido[i].t = t; else { pedido[igual].n += pedido[i].n; pedido.splice(i, 1); }
  pintarBolsa();
};
function abrirBolsa() { menu(false); if (!bolsa.open) bolsa.showModal(); ajustar(bolsa); }
$('#abrir-bolsa').onclick = abrirBolsa;
$('.cerrar').onclick = () => bolsa.close();
bolsa.onclick = e => { if (e.target === bolsa) bolsa.close(); };
$('#ver-carta').onclick = () => { bolsa.close(); $('#carta').scrollIntoView(); };
$('#form-pedido').onsubmit = e => {
  e.preventDefault(); const f = new FormData(e.target);
  enviar(['Hola, Fogonazo. Quiero pedir:', '', ...pedido.map(l => { const d = plato(l.id); return `${l.n} × ${d.a} (${d.p.toLowerCase()})${l.t === null ? '' : `, ${TERMINOS[l.t].toLowerCase()}`}: ${pesos(d.precio * l.n)}`; }), '', `Total: ${$('#total').textContent}`, `Entrega: ${f.get('entrega')}`, `Nombre: ${f.get('nombre').trim()}`].join('\n'));
};

/* Horario y reserva, siempre en hora de Colombia */
const bogota = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Bogota' }));
function estado() {
  const d = bogota(), h = d.getHours(), abre = d.getDay() !== NEGOCIO.cerrado, ya = abre && h >= NEGOCIO.abre && h < NEGOCIO.cierra, e = $('.estado');
  e.classList.toggle('abierto', ya);
  const manana = (d.getDay() + 1) % 7 === NEGOCIO.cerrado ? 'el martes' : 'mañana';
  e.textContent = ya ? 'Abierto ahora, hasta las 10 p. m.' : abre && h < NEGOCIO.abre ? 'Cerrado. Abrimos hoy a las 12 m.' : `Cerrado. Abrimos ${manana} a las 12 m.`;
}
const HORAS = [12, 13, 14, 18, 19, 20, 21], hora12 = h => `${h > 12 ? h - 12 : h}:00 ${h === 12 ? 'm.' : 'p. m.'}`;
const dias = [];
for (let i = 0, b = bogota(); dias.length < 6; i++) {
  const d = new Date(b.getFullYear(), b.getMonth(), b.getDate() + i);
  if (d.getDay() === NEGOCIO.cerrado || (!i && b.getHours() >= HORAS.at(-1))) continue;
  dias.push({ hoy: !i, corto: i ? d.toLocaleDateString('es-CO', { weekday: 'short' }).replace('.', '') : 'Hoy', num: d.getDate(), largo: d.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' }) });
}
const opcion = (n, v, txt, on) => `<label><input type="radio" name="${n}" value="${v}" required${on ? ' checked' : ''}><span>${txt}</span></label>`;
$('#ops-personas').innerHTML = [1, 2, 3, 4, 5, 6, '7 o más'].map(n => opcion('personas', n, n, n === 2)).join('');
$('#ops-dia').innerHTML = dias.map((d, i) => opcion('dia', i, `${d.corto}<br>${d.num}`, !i)).join('');
function horas() {
  const f = $('#form-reserva'), hoy = dias[f.dia.value].hoy, antes = +(f.hora?.value || 19), vale = HORAS.filter(h => !hoy || h > bogota().getHours());
  $('#ops-hora').innerHTML = vale.map(h => opcion('hora', h, hora12(h), h === (vale.includes(antes) ? antes : vale[0]))).join('');
}
$('#ops-dia').onchange = horas;
$('#form-reserva').onsubmit = e => {
  e.preventDefault(); const f = new FormData(e.target), n = f.get('personas');
  enviar(`Hola, Fogonazo. Quiero reservar una mesa para ${n === '1' ? '1 persona' : n + ' personas'} el ${dias[f.get('dia')].largo} a las ${hora12(+f.get('hora'))}\nNombre: ${f.get('nombre').trim()}`);
};

/* Tablero de salidas: a qué hora comes si pides ya, con letras que giran */
const ABC = ' ABCDEFGHIJKLMNÑOPQRSTUVWXYZÁÉÍÓÚ0123456789:'.split(''), fichas = [], SAL = [...PLATOS].sort((x, y) => x.min - y.min);
$('#tablero').innerHTML = SAL.map(d => `<li><span class="sr"></span><span class="hora" aria-hidden="true">${'<i></i>'.repeat(5)}<em>${'<i></i>'.repeat(2)}</em></span><span class="que" aria-hidden="true">${'<i></i>'.repeat(10)}</span><span class="tarda" aria-hidden="true">${d.min} min</span><button data-id="${d.id}" aria-label="Pedir ${d.a}">Pedir</button></li>`).join('');
$('#tablero').onclick = e => { const b = e.target.closest('[data-id]'); if (b) { agregar(b.dataset.id); b.textContent = 'Va'; clearTimeout(b.r); b.r = setTimeout(() => b.textContent = 'Pedir', 1100); } };
const filas = $$('#tablero li').map(li => [...li.querySelectorAll('i')].map(el => ({ el, es: ' ', va: ' ' }))); let idT = 0, tVisto = false, tAnt = 0;
filas.flat().forEach(f => { f.el.textContent = ' '; });
const poner = (f, c) => { f.es = c; f.el.textContent = c; f.el.classList.remove('gira'); void f.el.offsetWidth; f.el.classList.add('gira'); };
function girar(ahora) {
  idT = 0; if (ahora - tAnt > 42) { tAnt = ahora; for (const f of filas.flat()) if (f.es !== f.va) { if (f.pausa > 0) { f.pausa--; continue; } f.pasos--; poner(f, f.pasos > 0 ? ABC[1 + (f.pasos * 7 + f.k * 5) % (ABC.length - 2)] : f.va); } }
  if (filas.flat().some(f => f.es !== f.va)) idT = requestAnimationFrame(girar);
}
function salidas() {
  const d = bogota(), h = d.getHours(), cer = x => x.getDay() === NEGOCIO.cerrado, ya = !cer(d) && h >= NEGOCIO.abre && h < NEGOCIO.cierra, base = new Date(d);
  if (!ya) { if (cer(d) || h >= NEGOCIO.cierra) { base.setDate(base.getDate() + 1); if (cer(base)) base.setDate(base.getDate() + 1); } base.setHours(NEGOCIO.abre, 0, 0, 0); }
  const dia = base.getDate() === d.getDate() ? 'hoy' : (base - d) / 36e5 < 36 && base.getDate() === new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getDate() ? 'mañana' : 'el ' + base.toLocaleDateString('es-CO', { weekday: 'long' });
  $('#salidas-texto').textContent = ya ? 'Si pides ya, comes a esta hora. El tablero cambia cada minuto con el reloj.' : `Ahora está apagada. Esta es la primera tanda de ${dia}: la brasa abre a las 12 m.`;
  SAL.forEach((p, i) => {
    const s = new Date(base.getTime() + p.min * 6e4), H = s.getHours(), hh = String(H % 12 || 12).padStart(2) + ':' + String(s.getMinutes()).padStart(2, '0'), txt = hh + (H < 12 ? 'AM' : 'PM') + p.a.toUpperCase().padEnd(10);
    $('#tablero li:nth-child(' + (i + 1) + ') .sr').textContent = `${p.a}: sale a las ${hh.trim()}, tarda ${p.min} minutos.`;
    filas[i].forEach((f, k) => { const c = txt[k]; if (c !== f.va) { f.va = c; f.k = k + i; f.pasos = 5 + k % 4; f.pausa = f.es === ' ' && !f.visto ? i * 2 + k : 0; f.visto = 1; } if (quieto.matches) poner(f, c); });
  });
  if (!idT && !quieto.matches) idT = requestAnimationFrame(girar);
}
new IntersectionObserver((l, o) => { if (l[0].isIntersecting) { o.disconnect(); tVisto = true; salidas(); } }, { threshold: .2 }).observe($('.tablero'));

pintarBolsa(); estado(); setInterval(() => { estado(); if (tVisto) salidas(); }, 20000); horas(); pintarPunto(); ajustar();
document.fonts.load('900 20px Archivo').then(() => ajustar()); document.fonts.ready.then(() => ajustar());
