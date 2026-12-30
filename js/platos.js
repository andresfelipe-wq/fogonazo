// Carta y dibujos. Todo se dibuja con los seis colores de la marca y luz desde arriba a la izquierda.
const V = '#4a0420', H = '#2c0013', R = '#e30a00', S = '#a30012', P = '#ffb8c6', C = '#fff3ec';
const lienzo = d => `<svg viewBox="0 0 400 300" aria-hidden="true">${d}</svg>`;
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

const costilla = lienzo(`<g transform="rotate(-9 200 150)">
  ${rep(7, i => `<g transform="translate(${50 + i * 45} ${34 + Math.abs(i - 3) * 5})"><path d="M2 60V16C-4 2 10-6 15 3 21-6 35 2 28 16V60Z" fill="${C}"/><path d="M20 60V12c6-2 9-8 6-13 9 2 8 11 2 17v44Z" fill="${P}"/></g>`)}
  <path d="M30 104C32 72 66 78 88 76s210-6 250 0 40 32 38 70 6 90-24 98-250 14-292 4S26 160 30 104Z" fill="${H}"/>
  <path d="M30 100C32 70 66 74 88 72s210-6 250 0 40 32 38 66 4 78-24 86-250 14-292 4S26 154 30 100Z" fill="${V}"/>
  ${rep(7, i => `<path d="M${54 + i * 45} 92c-10 34-8 82 2 116" fill="none" stroke="${S}" stroke-width="21" stroke-linecap="round"/><path d="M${49 + i * 45} 96c-6 22-6 42-4 60" fill="none" stroke="${P}" stroke-width="6" stroke-linecap="round"/>`)}
  <path d="M96 232c0 20 3 32 9 32s9-12 9-32ZM250 228c0 30 3 44 9 44s9-14 9-44Z" fill="${V}"/></g>`);

const anca = lienzo(rep(4, i => `<g transform="translate(${20 + i * 74} ${64 - i * 9}) rotate(${-10 + i * 7} 60 90)">
  <path d="M6 58C0 10 40-14 78-8s56 40 50 84-20 104-58 108S12 120 6 58Z" fill="${H}" transform="translate(9 9)"/>
  <path d="M6 58C0 10 40-14 78-8s56 40 50 84-20 104-58 108S12 120 6 58Z" fill="${V}"/>
  <path d="M10 54C6 12 42-10 77-4s52 36 47 70c-10-30-28-46-54-48S24 30 10 54Z" fill="${C}"/>
  <path d="M18 66c8-28 30-38 52-36s44 22 46 54-18 82-46 86S12 118 18 66Z" fill="${S}"/>
  <path d="M28 74c6-20 22-30 42-28s34 18 36 42-14 64-36 68-46-44-42-82Z" fill="${R}"/>
  <path d="M44 78c10-10 24-10 32 0M50 104c10-6 20-4 30 6M56 130c6-4 12-4 18 0" fill="none" stroke="${P}" stroke-width="5" stroke-linecap="round"/>
</g>`) + rep(9, i => `<rect x="${58 + (i * 97) % 300}" y="${28 + (i * 53) % 46}" width="9" height="9" rx="2" fill="${C}" transform="rotate(${i * 31} ${62 + (i * 97) % 300} ${32 + (i * 53) % 46})"/>`));

const pollo = lienzo(`<g transform="rotate(-24 200 150)">
  <path d="M258 128h84c4-20 34-22 36-2 18 4 16 30-2 32 0 20-30 22-36 4h-82Z" fill="${C}"/><path d="M258 150h84c4 14 26 14 34 0 4 20-28 28-36 12h-82Z" fill="${P}"/>
  <path d="M30 150C30 74 98 40 160 48c56 8 84 52 116 72 14 10 14 42 0 52-36 24-62 64-120 70C92 248 30 220 30 150Z" fill="${S}"/>
  <path d="M30 144C30 72 98 38 160 46c56 8 84 52 116 72 8 6 11 18 10 30-40 8-60 48-126 56C92 212 36 200 30 144Z" fill="${R}"/>
  <path d="M96 70 66 208M140 60l-28 168M186 66l-28 160M228 92l-20 104" stroke="${H}" stroke-width="13" stroke-linecap="round"/>
  <path d="M56 116c10-26 28-38 48-44" fill="none" stroke="${P}" stroke-width="10" stroke-linecap="round"/></g>`);

const salchicha = (d, t) => `<g transform="${t}"><path d="${d}" fill="none" stroke="${V}" stroke-width="78" stroke-linecap="round" transform="translate(5 9)"/><path d="${d}" fill="none" stroke="${S}" stroke-width="76" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${R}" stroke-width="54" stroke-linecap="round" transform="translate(-4 -9)"/>
  ${rep(5, i => `<path d="M${88 + i * 50} ${92 + [16, 4, 0, 4, 16][i]}l24 34" stroke="${H}" stroke-width="11" stroke-linecap="round"/>`)}
  <path d="M74 106c34-24 74-34 118-34" fill="none" stroke="${P}" stroke-width="9" stroke-linecap="round"/>
  <path d="M28 146l-18 16M28 146l-24-4M372 146l18 16M372 146l24-4" stroke="${V}" stroke-width="8" stroke-linecap="round"/></g>`;
const chorizo = lienzo(salchicha('M62 136C120 92 280 92 338 136', 'translate(6 -34) rotate(-7 200 120)') + salchicha('M62 136C120 92 280 92 338 136', 'translate(-4 78) rotate(-7 200 120)'));

const mazorca = lienzo(`<g transform="rotate(-20 200 150)"><defs><clipPath id="mz"><path d="M96 150C96 98 170 88 250 94s130 34 130 56-50 50-130 56S96 202 96 150Z"/></clipPath></defs>
  <path d="M10 150C40 70 150 60 250 84 180 96 120 120 100 150c20 30 80 54 150 66C150 240 40 230 10 150Z" fill="${V}"/>
  <path d="M10 150C60 104 130 90 200 92M10 150c50 46 120 60 190 58" fill="none" stroke="${S}" stroke-width="7"/>
  <g clip-path="url(#mz)"><rect x="90" y="80" width="300" height="140" fill="${P}"/>
  ${rep(6, f => rep(13, i => `<rect x="${92 + i * 23 + (f % 2) * 11}" y="${92 + f * 20}" width="21" height="18" rx="7" fill="${(i * 7 + f * 5) % 11 < 2 ? V : (i + f * 3) % 7 === 0 ? S : f > 3 ? '#ffd9d6' : C}"/>`))}</g>
  <path d="M10 150c50-14 90-10 128 24-50 20-104 14-128-24Z" fill="${H}"/>
  <path d="M206 82l56-14 20 34c10 16 2 26-6 22s-12 14-10 34c0 12-14 12-16 0-2-22-10-24-18-22s-14-8-12-20Z" fill="${C}"/><path d="M206 82l56-14 12 20-58 14Z" fill="#fff"/></g>`);

const platano = lienzo(`<g transform="rotate(-10 200 150)">
  <path d="M20 118C60 236 310 262 384 120c8-14 14-10 12 6-10 130-300 200-376 30-8-18-6-46 0-38Z" fill="${H}"/>
  <path d="M20 112C70 60 320 50 388 112c-50 126-310 126-368 0Z" fill="${V}"/>
  <path d="M42 114C90 76 310 70 366 114c-52 96-270 96-324 0Z" fill="${R}"/>
  <path d="M60 116c50-30 230-34 288 0-50 58-232 62-288 0Z" fill="${S}"/>
  <path d="M84 104C130 66 280 62 324 100c14 14 4 26-10 24-10 0-10 12-12 34-2 18-26 18-28 0-2-20-8-26-18-24s-10 22-11 50c-1 20-30 20-32 0-2-34-6-44-18-44s-12 12-13 26c-2 16-26 16-28 0-2-22-6-32-18-32s-14 6-26 0-20-18-26-30Z" fill="${C}"/>
  <path d="M112 104c30-18 70-24 108-24" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
  ${rep(4, i => `<path d="M${146 + i * 40} 92l14 24" stroke="${R}" stroke-width="9" stroke-linecap="round"/>`)}</g>`);

const hongo = lienzo(`<path d="M150 160c2 50-10 76-20 98-6 18 146 18 140 0-10-22-22-48-20-98Z" fill="${P}"/><path d="M214 160c4 60 0 90-14 112 50 2 74-4 70-14-10-22-22-48-20-98Z" fill="#f08aa0"/>
  <path d="M22 158C22 210 378 210 378 158c-40-26-316-26-356 0Z" fill="${H}"/>
  ${rep(17, i => `<path d="M200 170L${40 + i * 20} ${176 + Math.sin(i / 16 * 3.14) * 18}" stroke="${S}" stroke-width="4"/>`)}
  <path d="M14 152C10 62 100 18 200 18s190 44 186 134c-2 22-26 20-60 14-80-14-172-14-252 0-34 6-58 8-60-14Z" fill="${S}"/>
  <path d="M14 152C10 62 100 18 200 18c60 0 118 16 152 48-60-14-160-10-222 22-44 22-60 50-68 80-28 4-46 2-48-16Z" fill="${R}"/>
  <path d="M118 46l62 98M178 28l72 114M240 26l66 108" stroke="${V}" stroke-width="14" stroke-linecap="round"/>
  <path d="M42 118c8-28 24-46 44-58" fill="none" stroke="${P}" stroke-width="10" stroke-linecap="round"/>`);

const rueda = (x, y, r, g) => `<g transform="translate(${x} ${y}) rotate(${g})"><circle r="${r}" cy="10" cx="5" fill="${V}"/><circle r="${r}" fill="${S}"/>${rep(14, i => `<circle r="9" cx="${(r - 2) * Math.cos(i * .4488)}" cy="${(r - 2) * Math.sin(i * .4488)}" fill="${S}"/>`)}<circle r="${r - 9}" fill="${P}"/>
  ${rep(14, i => `<path d="M0 ${-r * .36}L-9 ${-r + 18}Q0 ${-r + 8} 9 ${-r + 18}Z" fill="${C}" transform="rotate(${i * 25.7})"/>`)}
  <path d="M${-r * .7} ${-r * .38}H${r * .7}M${-r * .86} 0H${r * .86}M${-r * .7} ${r * .38}H${r * .7}" stroke="${R}" stroke-width="11" stroke-linecap="round"/><circle r="${r * .27}" fill="${H}"/></g>`;
const pina = lienzo(rueda(282, 112, 88, 28) + rueda(116, 122, 96, -18) + rueda(212, 200, 84, 8));

const lulada = lienzo(`<path d="M236 6l-34 150" stroke="${P}" stroke-width="15" stroke-linecap="round"/>
  <path d="M112 58h176l-24 214c-2 16-126 16-128 0Z" fill="${V}"/>
  <path d="M124 96h152l-19 168c-2 10-112 10-114 0Z" fill="${P}"/>
  <path d="M230 96h46l-19 168c-1 6-28 8-48 8 14-40 20-110 21-176Z" fill="#f08aa0"/>
  ${[[146, 104, -12], [196, 92, 14], [168, 150, 20], [216, 146, -9], [184, 200, 6]].map(([x, y, g]) => `<g transform="translate(${x} ${y}) rotate(${g} 22 22)"><rect width="46" height="44" rx="9" fill="${C}"/><path d="M8 30V14q0-6 6-6h12" fill="none" stroke="${P}" stroke-width="5" stroke-linecap="round"/></g>`).join('')}
  <path d="M112 58h176" stroke="${C}" stroke-width="9" stroke-linecap="round"/><path d="M134 86l16 150" stroke="${C}" stroke-width="8" stroke-linecap="round"/>
  <g transform="translate(108 74)"><circle r="52" fill="${V}"/><circle r="45" fill="${C}"/>${rep(4, i => `<path d="M0-6C-26-12-26-36 0-38 26-36 26-12 0-6Z" fill="${S}" transform="rotate(${i * 90 + 20})"/><g fill="${P}" transform="rotate(${i * 90 + 20})"><circle cx="-7" cy="-26" r="3.4"/><circle cx="7" cy="-26" r="3.4"/><circle cy="-16" r="3.4"/></g>`)}</g>`);

export const TERMINOS = ['Azul', 'Término medio', 'Tres cuartos', 'Bien asado'];
export const PLATOS = [
  { id: 'costilla', a: 'Costilla', p: 'Seis horas', precio: 46000, tipo: 'carnes', color: 'rojo', svg: costilla, texto: 'Costilla de res ahumada y barnizada con panela y ají. Se suelta con el tenedor.' },
  { id: 'anca', a: 'Anca', p: 'Punta a la sal', precio: 52000, tipo: 'carnes', color: 'rosa', svg: anca, termino: true, texto: '350 gramos de punta de anca con su gordo dorado y sal gruesa.' },
  { id: 'pollo', a: 'Pollo', p: 'Pierna y muslo', precio: 29000, tipo: 'carnes', color: 'hondo', svg: pollo, texto: 'Marinado un día en naranja agria y comino. La piel queda tostada.' },
  { id: 'chorizo', a: 'Chorizo', p: 'De la casa', precio: 18000, tipo: 'carnes', color: 'crema', svg: chorizo, texto: 'Dos chorizos de cerdo picados a cuchillo, con arepa y limón.' },
  { id: 'mazorca', a: 'Mazorca', p: 'Con mantequilla', precio: 12000, tipo: 'huerta', color: 'rojo', svg: mazorca, texto: 'Asada en su hoja y terminada con mantequilla de ajo quemado.' },
  { id: 'platano', a: 'Plátano', p: 'Con queso', precio: 14000, tipo: 'huerta', color: 'rosa', svg: platano, texto: 'Maduro abierto en su cáscara, relleno de queso costeño fundido.' },
  { id: 'hongo', a: 'Hongo', p: 'Sin carne', precio: 26000, tipo: 'huerta', color: 'crema', svg: hongo, texto: 'Portobello entero a la parrilla con chimichurri y yuca frita.' },
  { id: 'pina', a: 'Piña', p: 'A la brasa', precio: 11000, tipo: 'dulce', color: 'hondo', svg: pina, texto: 'Ruedas caramelizadas con canela y una bola de helado de vainilla.' },
  { id: 'lulada', a: 'Lulada', p: 'Mucho hielo', precio: 9000, tipo: 'dulce', color: 'rojo', svg: lulada, texto: 'Lulo machacado a mano, limón y hielo. Como en el Valle.' },
];
export const LLAMA = `<svg viewBox="0 0 100 150" aria-hidden="true"><use href="#llama" fill="${R}"/></svg>`;
