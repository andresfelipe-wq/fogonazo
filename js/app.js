import { encender } from './fuego.js';
import { PLATOS, TERMINOS, LLAMA } from './platos.js';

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

/* Portada */
encender($('.portada'), $('#fuego'), $('.portada h1 svg'));

/* Menú móvil */
const nav = $('.nav'), abrirMenu = $('#abrir-menu');
const menu = v => { nav.classList.toggle('abierta', v); abrirMenu.setAttribute('aria-expanded', v); };
abrirMenu.onclick = () => menu(!nav.classList.contains('abierta'));
$$('.nav nav a').forEach(a => a.onclick = () => menu(false));

/* Término de la carne */
const PUNTOS = [
  { a: 'Azul', p: 'Casi muge', g: 48, m: 2, x: 'Sellada por fuera y fría en el centro. Para quien pide la carne sin miedo.', c: ['#c4002f', '#dd3a5c', '#a35056'] },
  { a: 'Medio', p: 'Rojo y jugoso', g: 56, m: 4, x: 'Centro rojo y tibio, bordes rosados. Aquí la punta de anca suelta más jugo.', c: ['#e8405e', '#f0808f', '#94504f'] },
  { a: 'Tres cuartos', p: 'El de la casa', g: 64, m: 6, x: 'Centro apenas rosado y corteza bien tostada. Es como la servimos si no dices nada.', c: ['#f3a0a6', '#c98480', '#824544'] },
  { a: 'Bien asado', p: 'Sin juzgarte', g: 72, m: 9, x: 'Sin rosado, pero con el gordo derretido. La bajamos de la llama para que no se seque.', c: ['#a56b63', '#8f5751', '#6d3836'] },
];
const perilla = $('#termino'), corte = $('.corte');
let elegido = -1;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mezcla = (a, b, t) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t))})`; };
function cocinar() {
  const v = +perilla.value, i = Math.min(2, Math.floor(v)), t = v - i, A = PUNTOS[i], B = PUNTOS[i + 1], n = Math.round(v);
  ['centro', 'medio', 'borde'].forEach((k, j) => $('.' + k, corte).setAttribute('fill', mezcla(A.c[j], B.c[j], t)));
  $('.centro', corte).style.scale = 1.12 - v * .17; $('.medio', corte).style.scale = 1.05 - v * .06;
  $('#grados').textContent = Math.round(A.g + (B.g - A.g) * t) + '°';
  $('#minutos').textContent = Math.round(A.m + (B.m - A.m) * t) + ' min';
  if (n === elegido) return;
  elegido = n; const q = PUNTOS[n];
  $('#punto-rotulo').innerHTML = rotulo(q.a, q.p); $('#punto-texto').textContent = q.x;
  perilla.setAttribute('aria-valuetext', TERMINOS[n]);
  $$('.marcas button').forEach((b, j) => b.setAttribute('aria-pressed', j === n));
  ajustar($('.termino'));
}
perilla.oninput = cocinar;
$$('.marcas button').forEach((b, i) => b.onclick = () => {
  const de = +perilla.value, t0 = performance.now();
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { perilla.value = i; return cocinar(); }
  (function paso(ahora) { const k = Math.min(1, Math.max(0, (ahora - t0) / 500)); perilla.value = de + (i - de) * (1 - (1 - k) ** 3); cocinar(); if (k < 1) requestAnimationFrame(paso); })(t0);
});
$('#pedir-anca').onclick = () => { agregar('anca', elegido); abrirBolsa(); };

/* Carta */
$('.platos').innerHTML = PLATOS.map(d => `<li class="plato ${d.color}" data-tipo="${d.tipo}">${d.svg}<h3 class="rotulo">${rotulo(d.a, d.p)}</h3><p>${d.texto}</p><div class="pie"><span class="precio">${pesos(d.precio)}</span><button class="btn" data-id="${d.id}" aria-label="Agregar ${d.a} (${d.p}) al pedido">Agregar</button></div></li>`).join('');
$('.platos').onclick = e => {
  const b = e.target.closest('[data-id]'); if (!b) return;
  agregar(b.dataset.id); b.textContent = 'Al fuego'; clearTimeout(b.r); b.r = setTimeout(() => b.textContent = 'Agregar', 1100);
};
$('.filtros').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('.filtros button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const f = () => { $$('.plato').forEach(p => p.hidden = b.value && p.dataset.tipo !== b.value); ajustar($('.platos')); };
  document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches ? document.startViewTransition(f) : f();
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

/* Tiempos en la brasa: ancho proporcional a los minutos */
const TIEMPOS = [['Costilla', 360, '6 horas'], ['Pollo', 75, '75 min'], ['Anca', 40, '40 min'], ['Chorizo', 25, '25 min'], ['Mazorca', 15, '15 min'], ['Piña', 8, '8 min']];
$('.barras').innerHTML = TIEMPOS.map(([q, m, t]) => `<li><span class="q">${q}</span><span class="v"><i style="--w:${(m / 360).toFixed(4)}"></i><b>${t}</b></span></li>`).join('');

$('.vacia').insertAdjacentHTML('afterbegin', PLATOS[0].svg);
pintarBolsa(); estado(); setInterval(estado, 60000); horas(); cocinar(); ajustar();
document.fonts.load('900 20px Archivo').then(() => ajustar()); document.fonts.ready.then(() => ajustar());
