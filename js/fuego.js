// Fuego de la portada: llamas planas en WebGL que invierten el color del rótulo cuando lo alcanzan.
const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FRAG = `precision highp float;
uniform vec2 res;uniform float t,alto,soplo;uniform vec2 mano;uniform vec4 caja;uniform sampler2D rot;
const vec3 VINO=vec3(.290,.016,.125),ROJO=vec3(.890,.039,0.),ROSA=vec3(1.,.722,.776),SANGRE=vec3(.51,.0,.075);
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float une(float a,float b,float k){float m=max(k-abs(a-b),0.)/k;return max(a,b)+m*m*k*.25;}
// lenguas en punta: cada celda es una llama que late y se mece; se unen por la más alta
float lenguas(vec2 q,float paso,float sem,float H,float amp){
  float f=-9.;float c=floor(q.x/paso);
  for(int k=-2;k<=2;k++){float i=c+float(k);float a=h(vec2(i,sem)),b=h(vec2(i,sem+5.));
    float alt=H+amp*(a-.35+.42*sin(t*(1.1+b*1.3)+a*6.28)*.6);
    float s=clamp((q.y-H+amp*.9)/(alt-H+amp*.9),0.,1.);
    float cx=(i+.5+(b-.5)*.6)*paso+(sin(t*1.5+a*9.+q.y*7.)*.16+sin(t*.8+b*6.)*.12)*paso*s*s*1.7;
    float an=paso*(.80+b*.35)*pow(1.-s,1.45)-.002;
    f=une(f,s<1.?an-abs(q.x-cx):-1.,paso*.22);}
  return une(f,H-amp*.4-q.y,paso*.3);
}
// gota de fuego con la silueta del logo: panza redonda abajo y punta arriba
float gota(vec2 q,float paso,float sem,float y0,float al){
  float f=-9.;float c=floor(q.x/paso);
  for(int k=-1;k<=1;k++){float i=c+float(k);float a=h(vec2(i,sem)),b=h(vec2(i,sem+3.));
    float A=al*(.55+a*.6+.1*sin(t*(1.6+b)+a*6.));float b0=y0*(.6+b*.8);
    float s=(q.y-b0)/A;if(s<0.||s>1.)continue;
    float cx=(i+.5+(b-.5)*.5)*paso+sin(t*1.7+a*8.+s*2.6)*.09*paso*s*2.;
    f=max(f,A*.56*sqrt(s)*pow(1.-s,1.05)*1.25-abs(q.x-cx));}
  return f;
}
void main(){
  vec2 uv=gl_FragCoord.xy/res;float asp=res.x/res.y;vec2 q=vec2(uv.x*asp,uv.y);
  float e=1.1/res.y;
  float d=q.x-mano.x*asp;
  float H=alto+exp(-d*d*9.)*soplo*.11;
  float f1=max(lenguas(q,.30,1.,H,.24),lenguas(q+vec2(.13,0.),.17,2.,H-.03,.13));
  float f0=max(lenguas(q+vec2(.07,0.),.34,3.,H+.075,.27),lenguas(q,.21,4.,H+.04,.17));
  float halo=smoothstep(-e,e,f0),fue=smoothstep(-e,e,f1);
  float viveRosa=1.-smoothstep(.45,.95,alto);
  float ros=viveRosa>.01?smoothstep(-e,e,gota(q,.36,6.,H*.12,H*.56*viveRosa))*fue:0.;
  // chispas
  float chi=0.;
  for(int k=0;k<2;k++){float fk=float(k);vec2 c=vec2(q.x*(7.+fk*4.)+sin(q.y*5.+t+fk)*.25,q.y*(6.+fk*3.)-t*(.8+fk*.45));
    vec2 id=floor(c),r=fract(c)-.5;float a=h(id+fk*17.);
    r-=(vec2(h(id+3.),h(id+8.))-.5)*.6;r.y*=.62;
    float vida=smoothstep(H+.62,H+.02,uv.y+a*.25);
    chi=max(chi,step(.86,a)*smoothstep(.09,.07,length(r)/max(vida,.01)));}
  // rótulo, con temblor de calor cerca de la llama
  vec2 tuv=(gl_FragCoord.xy-caja.xy)/caja.zw;
  float cal=smoothstep(H+.35,H-.05,uv.y);
  tuv.x+=(n(vec2(q.x*5.,q.y*16.-t*2.6))-.5)*.012*cal;
  float tx=(tuv.x<0.||tuv.x>1.||tuv.y<0.||tuv.y>1.)?0.:texture2D(rot,vec2(tuv.x,1.-tuv.y)).a;
  vec3 fondo=mix(VINO,SANGRE,halo);fondo=mix(fondo,ROJO,max(fue,chi));fondo=mix(fondo,ROSA,ros);
  vec3 letra=mix(ROJO,VINO,fue);
  gl_FragColor=vec4(mix(fondo,letra,tx),1.);
}`;

export function encender(portada, lienzo, rotulo) {
  const gl = lienzo.getContext('webgl', { antialias: false, alpha: false });
  if (!gl) return;
  const prog = gl.createProgram();
  for (const [tipo, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const s = gl.createShader(tipo);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return; }
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(['res', 't', 'alto', 'soplo', 'mano', 'caja', 'rot'].map(k => [k, gl.getUniformLocation(prog, k)]));
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);

  const quieto = matchMedia('(prefers-reduced-motion:reduce)');
  const formas = [...rotulo.querySelectorAll('path')].map(p => ({ d: new Path2D(p.getAttribute('d')), m: p.transform.baseVal.consolidate()?.matrix }));
  const [, , VW, VH] = rotulo.getAttribute('viewBox').split(' ').map(Number);
  let caja = [0, 0, 1, 1], esc = 1, visible = true, id = 0, t = 7, antes = 0, mano = [.5, 0], soplo = 0, meta = 0;

  function medir() {
    const r = lienzo.getBoundingClientRect(), s = rotulo.getBoundingClientRect();
    esc = Math.min(devicePixelRatio || 1, r.width > 1500 ? 1.25 : 1.75);
    lienzo.width = Math.round(r.width * esc); lienzo.height = Math.round(r.height * esc);
    gl.viewport(0, 0, lienzo.width, lienzo.height);
    caja = [(s.left - r.left) * esc, (r.bottom - s.bottom) * esc, s.width * esc, s.height * esc];
    const c = document.createElement('canvas'); c.width = Math.round(caja[2]); c.height = Math.round(caja[3]);
    const x = c.getContext('2d'), k = c.width / VW;
    for (const f of formas) {
      const m = f.m || { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
      x.setTransform(k * m.a, 0, 0, k * m.d, k * m.e, k * m.f); x.fill(f.d);
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    pintar();
  }
  function pintar() {
    const tramo = Math.max(1, portada.offsetHeight - innerHeight);
    const av = quieto.matches ? 0 : Math.min(1, Math.max(0, -portada.getBoundingClientRect().top / tramo));
    gl.uniform2f(u.res, lienzo.width, lienzo.height);
    gl.uniform1f(u.t, t); gl.uniform1f(u.alto, .21 + av * av * .35 + av * .72); gl.uniform1f(u.soplo, soplo);
    gl.uniform2f(u.mano, mano[0], mano[1]); gl.uniform4f(u.caja, ...caja);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function cuadro(ahora) {
    id = 0;
    const dt = Math.min(.05, (ahora - antes) / 1000 || 0); antes = ahora;
    t += dt; soplo += (meta - soplo) * Math.min(1, dt * 4); pintar(); seguir();
  }
  function seguir() { if (!id && visible && !quieto.matches && !document.hidden) id = requestAnimationFrame(cuadro); }
  portada.addEventListener('pointermove', e => { mano = [e.clientX / innerWidth, 0]; meta = 1; });
  portada.addEventListener('pointerleave', () => { meta = 0; });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; seguir(); }).observe(portada);
  document.addEventListener('visibilitychange', seguir);
  new ResizeObserver(medir).observe(lienzo);
  lienzo.addEventListener('webglcontextlost', () => { visible = false; portada.classList.remove('viva'); });
  medir(); portada.classList.add('viva'); seguir();
}
