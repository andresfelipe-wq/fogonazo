// Quema: una imagen se consume y deja ver otra debajo, con borde de brasa. Lo usan la portada y la carne del asador.
const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FRAG = `precision highp float;
uniform vec2 res;uniform float t,q,chispas,tueste,hoja;uniform vec2 mano;uniform float soplo;
uniform sampler2D A,B;uniform vec2 ta,tb;uniform vec3 foco;uniform vec4 caja;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float r(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*r(p);p=p*2.03+vec2(17.3,9.1);a*=.5;}return s;}
vec2 cubre(vec2 uv,vec2 tam){float ra=res.x/res.y,ri=tam.x/tam.y;vec2 e=ra>ri?vec2(1.,ri/ra):vec2(ra/ri,1.);e/=foco.z;return uv*e+(1.-e)*foco.xy;}
void main(){
  vec2 uv=gl_FragCoord.xy/res,p=gl_FragCoord.xy/min(res.x,res.y);
  float n=fbm(p*3.1+vec2(0.,-t*.05)),fino=fbm(p*13.+vec2(t*.05,-t*.22));
  vec2 ub=cubre(uv,tb);vec3 bajo=texture2D(B,vec2(ub.x,1.-ub.y)).rgb,arriba;float d;
  if(hoja>.5){
    d=uv.y*.86+(1.-uv.x)*.14;
    vec2 g=(gl_FragCoord.xy-caja.xy)/caja.zw;float a=(g.x>0.&&g.x<1.&&g.y>0.&&g.y<1.)?texture2D(A,vec2(g.x,1.-g.y)).a:0.;
    arriba=mix(vec3(.29,.016,.125)*(.93+.12*fino),vec3(.89,.04,0.),a);
  }else{
    vec2 ua=cubre(uv,ta);arriba=texture2D(A,vec2(ua.x,1.-ua.y)).rgb;
    d=distance(ub*vec2(1.5,1.),vec2(.62,.47))*.92;
  }
  vec2 m=(uv-mano)*vec2(res.x/res.y,1.);
  float e=q+soplo*.13*exp(-dot(m,m)*16.)-(d+(n-.5)*.62+(fino-.5)*.11);
  float vivo=step(.001,q)*step(q,1.62);
  float quemado=smoothstep(-.17,-.004,e)*vivo;
  arriba*=mix(1.,.05,quemado*quemado);
  float lat=.72+.28*sin(t*5.+n*40.)*fino;
  bajo*=1.-.62*(1.-smoothstep(0.,.13,e))*vivo;
  float lum=dot(bajo,vec3(.3,.59,.11));
  bajo=mix(bajo,pow(bajo,vec3(1.55))*vec3(.82,.62,.5),clamp(tueste,0.,1.));
  bajo=mix(bajo,vec3(lum*.16,lum*.12,lum*.11),clamp(tueste-1.,0.,1.)*smoothstep(.25,.62,n+.25*(tueste-1.)));
  vec3 c=mix(arriba,bajo,smoothstep(-.004,.004,e)*step(.001,q));
  float b=exp(-abs(e)*(e>0.?62.:38.))*vivo,ha=exp(-abs(e)*9.)*vivo;
  c+=vec3(1.,.27,.03)*b*1.5*lat+vec3(1.,.72,.3)*pow(b,4.)*1.3*lat+vec3(.75,.09,.01)*ha*.33;
  for(int i=0;i<3;i++){float k=float(i),s=7.+k*5.;vec2 g=vec2(uv.x*res.x/res.y+.03*sin(uv.y*9.+t+k*2.),uv.y-t*(.09+.05*k))*s,c0=floor(g),f=fract(g)-.5;
    float az=h(c0+k*31.);vec2 o=vec2(az-.5,h(c0.yx+k*7.)-.5)*.7;float v=step(.83,az)*smoothstep(.055,.0,length(f-o))*(.4+.6*sin(t*7.+az*60.));
    c+=vec3(1.,.5,.13)*max(v,0.)*chispas*(1.-uv.y*.75);}
  gl_FragColor=vec4(c,1.);
}`;
const quieto = matchMedia('(prefers-reduced-motion:reduce)');
const cargar = u => new Promise((si, no) => { const i = new Image(); i.onload = () => i.decode().then(() => si(i), () => si(i)); i.onerror = no; i.src = u; });

/* opciones: a (imagen o función que dibuja el rótulo), b (imagen), foco [x, y, acercamiento], estado() => {q, chispas, tueste}, alCambiar */
export async function quemar(caja, lienzo, { a, rotulo, b, foco, estado }) {
  const gl = lienzo.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: false }); if (!gl) return null;
  const prog = gl.createProgram();
  for (const [tipo, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; } gl.attachShader(prog, s);
  }
  gl.linkProgram(prog); gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(['res', 't', 'q', 'chispas', 'tueste', 'hoja', 'mano', 'soplo', 'A', 'B', 'ta', 'tb', 'foco', 'caja'].map(k => [k, gl.getUniformLocation(prog, k)]));
  const textura = (n, img) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); if (img) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); };
  const [ia, ib] = await Promise.all([rotulo ? null : cargar(a), cargar(b)]); textura(0, ia); textura(1, ib);
  gl.uniform1i(u.A, 0); gl.uniform1i(u.B, 1); gl.uniform2f(u.tb, ib.width, ib.height); if (ia) gl.uniform2f(u.ta, ia.width, ia.height); gl.uniform1f(u.hoja, rotulo ? 1 : 0);
  const formas = rotulo && [...rotulo.querySelectorAll('path')].map(p => ({ d: new Path2D(p.getAttribute('d')), m: p.transform.baseVal.consolidate()?.matrix })), VB = rotulo?.getAttribute('viewBox').split(' ').map(Number);
  let visible = true, id = 0, t = 7, antes = 0, mano = [.5, .2], soplo = 0, meta = 0, vivo = true;
  function medir() {
    if (!vivo) return; const r = lienzo.getBoundingClientRect(); if (!r.width) return; const esc = Math.min(devicePixelRatio || 1, r.width > 1300 ? 1.2 : 1.6);
    lienzo.width = Math.round(r.width * esc); lienzo.height = Math.round(r.height * esc); gl.viewport(0, 0, lienzo.width, lienzo.height);
    if (rotulo) {
      const s = rotulo.getBoundingClientRect(), k = document.createElement('canvas'); k.width = Math.round(s.width * esc); k.height = Math.round(s.height * esc); const x = k.getContext('2d'), z = k.width / VB[2];
      for (const f of formas) { const m = f.m || { a: 1, d: 1, e: 0, f: 0 }; x.setTransform(z * m.a, 0, 0, z * m.d, z * m.e, z * m.f); x.fill(f.d); }
      gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, k);
      gl.uniform4f(u.caja, (s.left - r.left) * esc, (r.bottom - s.bottom) * esc, s.width * esc, s.height * esc);
    }
    pintar();
  }
  function pintar() {
    if (!vivo) return; const e = estado(), f = typeof foco === 'function' ? foco() : foco;
    gl.uniform2f(u.res, lienzo.width, lienzo.height); gl.uniform1f(u.t, t); gl.uniform1f(u.q, e.q); gl.uniform1f(u.chispas, quieto.matches ? 0 : e.chispas); gl.uniform1f(u.tueste, e.tueste || 0);
    gl.uniform2f(u.mano, ...mano); gl.uniform1f(u.soplo, soplo); gl.uniform3f(u.foco, ...f); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function cuadro(ahora) { id = 0; const dt = Math.min(.05, (ahora - antes) / 1000 || 0); antes = ahora; t += dt; soplo += (meta - soplo) * Math.min(1, dt * 4); pintar(); seguir(); }
  const seguir = () => { if (!id && visible && vivo && !quieto.matches && !document.hidden) id = requestAnimationFrame(cuadro); };
  if (rotulo) { caja.addEventListener('pointermove', e => { const r = lienzo.getBoundingClientRect(); mano = [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height]; meta = 1; }); caja.addEventListener('pointerleave', () => { meta = 0; }); }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; seguir(); }).observe(lienzo);
  document.addEventListener('visibilitychange', seguir); new ResizeObserver(medir).observe(lienzo);
  lienzo.addEventListener('webglcontextlost', () => { vivo = false; caja.classList.remove('viva'); });
  medir(); caja.classList.add('viva'); seguir(); return { pintar, medir };
}
