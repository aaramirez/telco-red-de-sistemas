(function(){
const $=s=>document.querySelector(s);
const root=document.documentElement;
const tok=n=>getComputedStyle(root).getPropertyValue(n).trim();
const fmt=(n,d=2)=>{const p=Math.pow(10,d);const r=Math.round(n*p)/p;return (Object.is(r,-0)?0:r).toFixed(d);};
const short=n=>{const r=Math.round(n*100)/100;return String(Object.is(r,-0)?0:r);};
const num=id=>parseFloat($(id).value);
const renders=[];

function canvasWidget(c,ratio,draw){
  const ctx=c.getContext('2d');
  const r=()=>{const w=c.clientWidth;if(!w)return;const rt=typeof ratio==='function'?ratio(w):ratio;const h=Math.round(w*rt);const d=window.devicePixelRatio||1;c.width=Math.round(w*d);c.height=Math.round(h*d);c.style.height=h+'px';ctx.setTransform(d,0,0,d,0,0);draw(ctx,w,h);};
  renders.push(r);new ResizeObserver(r).observe(c);r();return r;
}
const rerenderAll=()=>renders.forEach(r=>r());
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',rerenderAll);
new MutationObserver(rerenderAll).observe(root,{attributes:true,attributeFilter:['data-theme']});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(rerenderAll);

function niceStep(range){const raw=range/8;const m=Math.pow(10,Math.floor(Math.log10(raw)));const n=raw/m;return (n<1.5?1:n<3?2:n<7?5:10)*m;}
function frame(ctx,w,h,v){
  const p={l:34,r:10,t:10,b:22};const pw=w-p.l-p.r,ph=h-p.t-p.b;
  let x0=v.x0,x1=v.x1,y0=v.y0,y1=v.y1;
  if(v.equal){const s=(x1-x0)/pw;const half=ph*s/2;const cy=v.cy||0;y0=cy-half;y1=cy+half;}
  const X=x=>p.l+(x-x0)/(x1-x0)*pw,Y=y=>p.t+(y1-y)/(y1-y0)*ph;
  const IX=px=>x0+(px-p.l)/pw*(x1-x0),IY=py=>y1-(py-p.t)/ph*(y1-y0);
  ctx.clearRect(0,0,w,h);
  const sx=v.sx||niceStep(x1-x0),sy=v.sy||niceStep(y1-y0);
  ctx.lineWidth=1;ctx.strokeStyle=tok('--grid');
  for(let x=Math.ceil(x0/sx)*sx;x<=x1+1e-9;x+=sx){ctx.beginPath();ctx.moveTo(X(x),p.t);ctx.lineTo(X(x),p.t+ph);ctx.stroke();}
  for(let y=Math.ceil(y0/sy)*sy;y<=y1+1e-9;y+=sy){ctx.beginPath();ctx.moveTo(p.l,Y(y));ctx.lineTo(p.l+pw,Y(y));ctx.stroke();}
  ctx.strokeStyle=tok('--muted');ctx.lineWidth=1.2;
  if(y0<=0&&y1>=0){ctx.beginPath();ctx.moveTo(p.l,Y(0));ctx.lineTo(p.l+pw,Y(0));ctx.stroke();}
  if(x0<=0&&x1>=0){ctx.beginPath();ctx.moveTo(X(0),p.t);ctx.lineTo(X(0),p.t+ph);ctx.stroke();}
  // v.etiqueta: formato de las marcas de los ejes (coma decimal, múltiplos de π…); sin ella, short
  const et=v.etiqueta||short;
  ctx.font='11px '+tok('--f-mono');ctx.fillStyle=tok('--muted');
  ctx.textAlign='center';ctx.textBaseline='top';
  for(let x=Math.ceil(x0/sx)*sx;x<=x1+1e-9;x+=sx)ctx.fillText(et(x),X(x),p.t+ph+5);
  ctx.textAlign='right';ctx.textBaseline='middle';
  for(let y=Math.ceil(y0/sy)*sy;y<=y1+1e-9;y+=sy)ctx.fillText(et(y),p.l-5,Y(y));
  return {X,Y,IX,IY,x0,x1,y0,y1,p,pw,ph,clip(){ctx.save();ctx.beginPath();ctx.rect(p.l,p.t,pw,ph);ctx.clip();}};
}
function curve(ctx,F,f,color,lw,dash){
  F.clip();ctx.strokeStyle=color;ctx.lineWidth=lw||2.5;ctx.setLineDash(dash||[]);ctx.beginPath();
  const N=500,span=F.y1-F.y0;let pen=false;
  for(let i=0;i<=N;i++){const x=F.x0+(F.x1-F.x0)*i/N;const y=f(x);if(!isFinite(y)||y>F.y1+span*3||y<F.y0-span*3){pen=false;continue;}const px=F.X(x),py=F.Y(y);pen?ctx.lineTo(px,py):ctx.moveTo(px,py);pen=true;}
  ctx.stroke();ctx.restore();
}
function dot(ctx,x,y,color,r){ctx.beginPath();ctx.arc(x,y,r||5,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();}
function arrow(ctx,x0,y0,x1,y1,color,lw){
  const a=Math.atan2(y1-y0,x1-x0),L=Math.hypot(x1-x0,y1-y0),hd=Math.min(12,L*.4);
  ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=lw||3;ctx.setLineDash([]);
  ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1-hd*.7*Math.cos(a),y1-hd*.7*Math.sin(a));ctx.stroke();
  ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x1-hd*Math.cos(a-.4),y1-hd*Math.sin(a-.4));ctx.lineTo(x1-hd*Math.cos(a+.4),y1-hd*Math.sin(a+.4));ctx.closePath();ctx.fill();
}
function label(ctx,t,x,y,color,align){ctx.font='600 14px '+tok('--f-body');ctx.fillStyle=color;ctx.textAlign=align||'left';ctx.textBaseline='middle';ctx.fillText(t,x,y);}
function hexRgb(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return [n>>16&255,n>>8&255,n&255];}
function lerp(a,b,t){return a.map((v,i)=>Math.round(v+(b[i]-v)*t));}
function bindOut(id,f){const el=$(id),o=$(id+'-o');const u=()=>{o.textContent=f?f(parseFloat(el.value)):short(parseFloat(el.value));};el.addEventListener('input',u);u();}
const wide=w=>w<520?0.85:0.55;


function seg(ctx,F,f,xa,xb,color,lw,N){
  F.clip();ctx.strokeStyle=color;ctx.lineWidth=lw||2.5;ctx.setLineDash([]);ctx.beginPath();
  N=N||600;const span=F.y1-F.y0;let pen=false;
  for(let i=0;i<=N;i++){const x=xa+(xb-xa)*i/N,y=f(x);if(!isFinite(y)||y>F.y1+span*3||y<F.y0-span*3){pen=false;continue;}const px=F.X(x),py=F.Y(y);pen?ctx.lineTo(px,py):ctx.moveTo(px,py);pen=true;}
  ctx.stroke();ctx.restore();
}
function ring(ctx,x,y,color,fill){ctx.beginPath();ctx.arc(x,y,6,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle=color;ctx.stroke();}

/* ---------- Navegación entre páginas y avance ---------- */
// Datos del curso: los escribe el motor al generar el sitio
const CURSO={"prefijo": "trs-"};
const PAGES=[["index", "index.html", "", "Inicio", 0, 0], ["temario", "temario.html", "", "Tabla de contenido", 0, "temario"], ["del-organigrama-al-resultado", "01-del-organigrama-al-resultado.html", "01", "Del organigrama al resultado", 0, 1], ["el-pensamiento-sistemico", "02-el-pensamiento-sistemico.html", "02", "El pensamiento sistémico", 0, 1], ["la-empresa-como-sistema-viable", "03-la-empresa-como-sistema-viable.html", "03", "La empresa como sistema viable", 0, 1], ["gestion-por-resultados-y-estructuras", "04-gestion-por-resultados-y-estructuras.html", "04", "Resultados y estructuras modernas", 0, 1], ["que-es-un-sistema", "05-que-es-un-sistema.html", "05", "Qué es un sistema", 0, 2], ["que-no-es-un-sistema", "06-que-no-es-un-sistema.html", "06", "Qué no es un sistema", 0, 2], ["el-sistema-orientado-a-resultados", "07-el-sistema-orientado-a-resultados.html", "07", "Orientado a resultados", 0, 2], ["personas-capacidades-y-roles", "08-personas-capacidades-y-roles.html", "08", "Personas, capacidades y roles", 0, 2], ["la-ficha-de-arquitectura", "09-la-ficha-de-arquitectura.html", "09", "La ficha de arquitectura", 0, 2], ["como-se-implementa-un-sistema", "10-como-se-implementa-un-sistema.html", "10", "Cómo se implementa un sistema", 0, 2], ["interfaces-y-contratos", "11-interfaces-y-contratos.html", "11", "Interfaces y contratos", 0, 2], ["gobierno-decisiones-y-autonomia", "12-gobierno-decisiones-y-autonomia.html", "12", "Gobierno y autonomía", 0, 2], ["fibra-ejemplo-hoy", "13-fibra-ejemplo-hoy.html", "13", "Fibra Ejemplo hoy", 0, 3], ["el-arbol-de-valor", "14-el-arbol-de-valor.html", "14", "El árbol de valor", 0, 3], ["las-metas-de-la-direccion", "15-las-metas-de-la-direccion.html", "15", "Las metas de la dirección", 0, 3], ["el-mapa-de-35-sistemas", "16-el-mapa-de-35-sistemas.html", "16", "El mapa de 35 sistemas", 0, 3], ["como-leer-un-expediente", "17-como-leer-un-expediente.html", "17", "Cómo leer un expediente", 0, 3], ["s00-generacion-de-valor", "18-s00-generacion-de-valor.html", "18", "S00 Generación de valor", 0, 4], ["s01-rentabilidad-operativa", "19-s01-rentabilidad-operativa.html", "19", "S01 Rentabilidad operativa", 0, 4], ["s02-crecimiento-de-ingresos", "20-s02-crecimiento-de-ingresos.html", "20", "S02 Crecimiento de ingresos", 0, 4], ["s03-eficiencia-de-gastos", "21-s03-eficiencia-de-gastos.html", "21", "S03 Eficiencia de gastos", 0, 4], ["i01-adquisicion", "22-i01-adquisicion.html", "22", "I01 Adquisición", 0, 5], ["i02-retencion", "23-i02-retencion.html", "23", "I02 Retención", 0, 5], ["i03-expansion", "24-i03-expansion.html", "24", "I03 Expansión", 0, 5], ["i04-reactivacion", "25-i04-reactivacion.html", "25", "I04 Reactivación", 0, 5], ["i05-monetizacion", "26-i05-monetizacion.html", "26", "I05 Monetización", 0, 5], ["i06-desarrollo-de-mercados", "27-i06-desarrollo-de-mercados.html", "27", "I06 Desarrollo de mercados", 0, 5], ["i07-desarrollo-de-productos", "28-i07-desarrollo-de-productos.html", "28", "I07 Desarrollo de productos", 0, 5], ["i08-aseguramiento-de-ingresos", "29-i08-aseguramiento-de-ingresos.html", "29", "I08 Aseguramiento de ingresos", 0, 5], ["g01-operacion-de-red", "30-g01-operacion-de-red.html", "30", "G01 Operación de red", 0, 6], ["g02-mantenimiento", "31-g02-mantenimiento.html", "31", "G02 Mantenimiento", 0, 6], ["g03-instalaciones", "32-g03-instalaciones.html", "32", "G03 Instalaciones", 0, 6], ["g04-atencion-al-cliente", "33-g04-atencion-al-cliente.html", "33", "G04 Atención al cliente", 0, 6], ["g05-productividad", "34-g05-productividad.html", "34", "G05 Productividad", 0, 6], ["g06-operacion-tecnologica", "35-g06-operacion-tecnologica.html", "35", "G06 Operación tecnológica", 0, 6], ["g07-abastecimiento", "36-g07-abastecimiento.html", "36", "G07 Abastecimiento y proveedores", 0, 6], ["g08-eficiencia-administrativa", "37-g08-eficiencia-administrativa.html", "37", "G08 Eficiencia administrativa", 0, 6], ["t01-inteligencia-empresarial", "38-t01-inteligencia-empresarial.html", "38", "T01 Inteligencia empresarial", 0, 7], ["t02-desarrollo-del-talento", "39-t02-desarrollo-del-talento.html", "39", "T02 Desarrollo del talento", 0, 7], ["t03-ia-y-automatizacion", "40-t03-ia-y-automatizacion.html", "40", "T03 IA y automatización", 0, 7], ["t04-innovacion", "41-t04-innovacion.html", "41", "T04 Innovación", 0, 7], ["t05-experiencia-del-cliente", "42-t05-experiencia-del-cliente.html", "42", "T05 Experiencia del cliente", 0, 7], ["t06-riesgos-y-cumplimiento", "43-t06-riesgos-y-cumplimiento.html", "43", "T06 Riesgos y cumplimiento", 0, 7], ["t07-infraestructura-y-activos", "44-t07-infraestructura-y-activos.html", "44", "T07 Infraestructura y activos", 0, 7], ["t08-aprendizaje-y-mejora", "45-t08-aprendizaje-y-mejora.html", "45", "T08 Aprendizaje y mejora continua", 0, 7], ["t09-tecnologia-y-datos", "46-t09-tecnologia-y-datos.html", "46", "T09 Tecnología y datos", 0, 7], ["t10-finanzas-y-tesoreria", "47-t10-finanzas-y-tesoreria.html", "47", "T10 Finanzas y tesorería", 0, 7], ["d01-direccion-estrategica", "48-d01-direccion-estrategica.html", "48", "D01 Dirección estratégica", 0, 8], ["d02-gestion-de-resultados", "49-d02-gestion-de-resultados.html", "49", "D02 Gestión de resultados", 0, 8], ["d03-asignacion-de-recursos", "50-d03-asignacion-de-recursos.html", "50", "D03 Asignación de recursos", 0, 8], ["d04-coordinacion-y-conflictos", "51-d04-coordinacion-y-conflictos.html", "51", "D04 Coordinación y conflictos", 0, 8], ["d05-evaluacion-y-adaptacion", "52-d05-evaluacion-y-adaptacion.html", "52", "D05 Evaluación y adaptación", 0, 8], ["la-revision-transversal", "53-la-revision-transversal.html", "53", "La revisión transversal", 0, 9], ["la-hoja-de-ruta", "54-la-hoja-de-ruta.html", "54", "La hoja de ruta", 0, 9], ["la-plataforma-esm", "55-la-plataforma-esm.html", "55", "La plataforma ESM", 0, 9], ["un-ano-de-operacion", "56-un-ano-de-operacion.html", "56", "Un año de operación", 0, 9], ["criticas-y-limites", "57-criticas-y-limites.html", "57", "Críticas y límites", 0, 9]];
const ETAPAS=[["temario", "Tabla de contenido"], [1, "Parte 1 · Antecedentes"], [2, "Parte 2 · Base teórica del modelo"], [3, "Parte 3 · Fibra Ejemplo: el árbol y el mapa"], [4, "Parte 4 · Metasistema y resultados económicos"], [5, "Parte 5 · Sistemas de ingresos"], [6, "Parte 6 · Sistemas de gastos"], [7, "Parte 7 · Sistemas habilitadores"], [8, "Parte 8 · Sistemas de gobierno"], [9, "Parte 9 · Integración y puesta en marcha"]];
const PREF=CURSO.prefijo;
const store={get(k){try{return localStorage.getItem(k);}catch(e){return null;}},set(k,v){try{localStorage.setItem(k,v);}catch(e){}}};
const holder=document.querySelector('[data-page]');
const page=holder?holder.getAttribute('data-page'):'';
const mods=PAGES.filter(p=>/^\d/.test(p[2])&&!p[4]);
const isDone=id=>store.get(PREF+id)==='1';
function sync(){
  let n=0;
  mods.forEach(([id])=>{const d=isDone(id);if(d)n++;document.querySelectorAll('[data-id="'+id+'"]').forEach(a=>a.classList.toggle('done',d));});
  const p=$('#prog'),b=$('#prog-bar');if(p)p.textContent=n+' de '+mods.length;if(b)b.style.width=(n/mods.length*100)+'%';
  document.querySelectorAll('[data-etapa-cuenta]').forEach(s=>{const k=s.getAttribute('data-etapa-cuenta'),ms=mods.filter(m=>String(m[5])===k);s.textContent=ms.filter(m=>isDone(m[0])).length+'/'+ms.length;});
}
(function(){
  const nav=$('#toc');
  if(nav){
    const item=([id,f,n,t,soon])=>soon?`<li><span class="soon" data-id="${id}" title="En preparación"><span class="n">${n}</span>${t}<span class="ck"></span></span></li>`:`<li><a href="${f}" data-id="${id}"${id===page?' aria-current="page" class="active"':''}><span class="n">${n||'·'}</span>${t}<span class="ck"${n?'':' style="visibility:hidden"'}></span></a></li>`;
    const actual=PAGES.find(p=>p[0]===page),aqui=actual&&actual[2]?actual[2]+' · '+actual[3]:'Inicio';
    const grupos=ETAPAS.map(([k,rot])=>{const ps=PAGES.filter(p=>p[5]===k),hay=ps.some(p=>/^\d/.test(p[2]));
      return `<details class="etapa"${actual&&actual[5]===k?' open':''}><summary><span>${rot}</span>${hay?`<span class="cuenta" data-etapa-cuenta="${k}"></span>`:''}</summary><ol>${ps.map(item).join('')}</ol></details>`;}).join('');
    const escritorio=matchMedia('(min-width:901px)');
    const plegada=store.get(PREF+'ruta')==='0';
    nav.innerHTML=`<details class="ruta"${escritorio.matches&&!plegada?' open':''}><summary><span class="eyebrow">Ruta</span><span class="aqui">${aqui}</span></summary>`+
      `<ol class="ini">${PAGES.filter(p=>p[5]===0).map(item).join('')}</ol>${grupos}`+
      '<div class="prog"><span>Tu avance: <b id="prog"></b></span><div class="bar"><i id="prog-bar"></i></div><span>Se guarda solo en este navegador.</span></div></details>';
    const ruta=nav.querySelector('.ruta');
    const capa=nav.closest('.layout');
    const marcar=()=>{if(capa)capa.classList.toggle('toc-cerrada',escritorio.matches&&!ruta.open);};
    escritorio.addEventListener('change',e=>{ruta.open=e.matches&&store.get(PREF+'ruta')!=='0';marcar();});
    ruta.addEventListener('toggle',()=>{if(escritorio.matches)store.set(PREF+'ruta',ruta.open?'1':'0');marcar();});
    marcar();
  }
  const pg=$('#pager');
  if(pg){
    const open=PAGES.filter(p=>!p[4]),i=open.findIndex(p=>p[0]===page),prev=open[i-1],next=open[i+1];
    const lab=p=>(p[2]?p[2]+' · ':'')+p[3];
    pg.innerHTML=(prev?`<a class="prev" href="${prev[1]}"><small>← Anterior</small>${lab(prev)}</a>`:'')+(next?`<a class="next" href="${next[1]}"><small>Siguiente →</small>${lab(next)}</a>`:'');
  }
  const cb=$('#got');
  if(cb){cb.checked=isDone(page);cb.addEventListener('change',()=>{store.set(PREF+page,cb.checked?'1':'0');sync();});}
  // Portada: un enlace a #parte-N abre su etapa plegada
  const etapaDe=h=>{const t=h&&h.length>1&&document.getElementById(decodeURIComponent(h.slice(1)));return t&&t.matches('details.stage')?t:null;};
  const abrirAncla=()=>{const t=etapaDe(location.hash);if(t){t.open=true;t.scrollIntoView();}};
  document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]'),t=a&&etapaDe(a.getAttribute('href'));if(t)t.open=true;});
  window.addEventListener('hashchange',abrirAncla);abrirAncla();
  // Comandos: una pestaña por sistema operativo (se recuerda) y «Copiar» en cada línea
  const soDetectado=(()=>{const p=((navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||navigator.userAgent||'').toLowerCase();return /win/.test(p)?'win':/mac|iphone|ipad/.test(p)?'mac':/linux|android|cros|x11/.test(p)?'linux':'win';})();
  let so=store.get(PREF+'so')||soDetectado;
  const cajas=[...document.querySelectorAll('.cmds')];
  const elegir=caja=>{const tabs=[...caja.querySelectorAll('[role="tab"]')];if(!tabs.length)return;const t=tabs.find(b=>b.dataset.so.split(' ').includes(so))||tabs[0];
    tabs.forEach(b=>{const on=b===t;b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on;});};
  cajas.forEach((caja,k)=>{const tabs=[...caja.querySelectorAll('[role="tab"]')],panels=[...caja.querySelectorAll('[role="tabpanel"]')];
    tabs.forEach((b,i)=>{b.id='so-'+k+'-'+i;panels[i].id='so-'+k+'-'+i+'-p';b.setAttribute('aria-controls',panels[i].id);panels[i].setAttribute('aria-labelledby',b.id);
      b.addEventListener('click',()=>{const lista=b.dataset.so.split(' ');if(!lista.includes(so))so=lista[0];store.set(PREF+'so',so);cajas.forEach(elegir);});
      b.addEventListener('keydown',ev=>{const d=ev.key==='ArrowRight'?1:ev.key==='ArrowLeft'?-1:0;if(!d)return;ev.preventDefault();const n=tabs[(i+d+tabs.length)%tabs.length];n.click();n.focus();});});
    elegir(caja);});
  const aviso=document.createElement('span');aviso.setAttribute('aria-live','polite');aviso.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';document.body.appendChild(aviso);
  document.querySelectorAll('.copiar').forEach(b=>{const c=b.parentElement.querySelector('code');if(c)b.setAttribute('aria-label','Copiar: '+c.textContent.slice(0,80));});
  /* Scripts largos: se ven 20 líneas con scroll; «Ver las N líneas» abre el bloque completo y lo vuelve a cerrar */
  document.addEventListener('click',ev=>{const b=ev.target.closest('.ver-todo');if(!b)return;const caja=b.closest('.code-lineas');
    if(!b.dataset.rotulo)b.dataset.rotulo=b.textContent;const abierto=caja.classList.toggle('abierto');
    b.setAttribute('aria-expanded',abierto?'true':'false');b.textContent=abierto?'Ver menos':b.dataset.rotulo;
    if(!abierto)caja.scrollIntoView({block:'nearest'});});
  const copiaVieja=t=>new Promise((ok,mal)=>{const a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;opacity:0';document.body.appendChild(a);a.select();let r=false;try{r=document.execCommand('copy');}catch(e){}a.remove();r?ok():mal();});
  const copiarTexto=t=>(navigator.clipboard&&window.isSecureContext)?navigator.clipboard.writeText(t).catch(()=>copiaVieja(t)):copiaVieja(t);
  document.addEventListener('click',ev=>{const b=ev.target.closest('.copiar');if(!b)return;const c=b.parentElement.querySelector('code');if(!c)return;
    copiarTexto(c.textContent).then(()=>{b.textContent='Copiado';b.classList.add('ok');aviso.textContent='Copiado';setTimeout(()=>{b.textContent='Copiar';b.classList.remove('ok');aviso.textContent='';},1500);},
      ()=>{b.textContent='Selecciónalo y copia';const r=document.createRange();r.selectNodeContents(c);const s=getSelection();s.removeAllRanges();s.addRange(r);});});
  sync();
})();

/* Figuras: si la letra más pequeña queda por debajo de 11 px, un botón la abre a pantalla completa con letra legible */
(function(){
  const LEGIBLE=11,COMODA=14;let visor=null,hoja,copia,vb,ancho;
  const letra=svg=>{const v=svg.viewBox.baseVal.width;if(!v)return null;
    let m=Infinity;svg.querySelectorAll('text').forEach(t=>{if(t.textContent.trim())m=Math.min(m,parseFloat(getComputedStyle(t).fontSize));});
    return m<Infinity?{v,m}:null;};
  const medir=()=>document.querySelectorAll('main .fig>.lienzo>svg').forEach(svg=>{
    const w=svg.getBoundingClientRect().width,l=letra(svg);if(!w||!l)return;
    const f=svg.closest('.fig');let b=f.querySelector('.ampliar');
    if(!b){if(l.m*w/l.v>=LEGIBLE)return;b=document.createElement('button');b.type='button';b.className='ampliar';b.textContent='Ampliar la figura';
      f.querySelector('.lienzo').after(b);b.addEventListener('click',()=>abrir(svg));}
    b.hidden=l.m*w/l.v>=LEGIBLE;});
  const poner=w=>{const cx=(hoja.scrollLeft+hoja.clientWidth/2)/hoja.scrollWidth,cy=(hoja.scrollTop+hoja.clientHeight/2)/hoja.scrollHeight;
    ancho=Math.max(200,Math.min(w,vb*4));copia.style.width=ancho+'px';
    hoja.scrollLeft=cx*hoja.scrollWidth-hoja.clientWidth/2;hoja.scrollTop=cy*hoja.scrollHeight-hoja.clientHeight/2;};
  const crear=()=>{visor=document.createElement('dialog');visor.className='visor';visor.setAttribute('aria-label','Figura ampliada');
    visor.innerHTML='<div class="barra"><button type="button" aria-label="Alejar">−</button><button type="button" aria-label="Acercar">+</button><button type="button">Ver entera</button><button type="button" class="cerrar">Cerrar</button></div><div class="fig" tabindex="0" role="group" aria-label="Desliza para recorrer la figura"></div>';
    const [menos,mas,toda,cerrar]=visor.querySelectorAll('button');hoja=visor.querySelector('.fig');
    menos.onclick=()=>poner(ancho/1.3);mas.onclick=()=>poner(ancho*1.3);
    toda.onclick=()=>{const v=copia.viewBox.baseVal;poner(Math.min(hoja.clientWidth-24,(hoja.clientHeight-24)*v.width/v.height));};
    cerrar.onclick=()=>visor.close();visor.addEventListener('close',()=>{hoja.textContent='';document.documentElement.style.overflow='';});
    document.body.appendChild(visor);};
  const abrir=svg=>{if(!visor)crear();const l=letra(svg);vb=l.v;copia=svg.cloneNode(true);hoja.replaceChildren(copia);
    visor.showModal();document.documentElement.style.overflow='hidden';
    poner(Math.max(hoja.clientWidth-24,vb*COMODA/l.m));hoja.scrollLeft=0;hoja.scrollTop=0;};
  if(!window.HTMLDialogElement)return;
  const iniciar=()=>{medir();let t;window.addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(medir,150);});};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar);else iniciar();
})();

/* Fórmulas: KaTeX dibuja cada .math (en línea) y .math-display (en bloque). Sin KaTeX queda el TeX legible.
   Un laboratorio que escribe fórmulas nuevas llama a Lab.renderMath(su_contenedor). */
function renderMath(raiz){
  if(!window.katex)return;
  (raiz||document).querySelectorAll('.math,.math-display').forEach(el=>{
    if(el.dataset.tex!==undefined)return;
    const tex=el.textContent;el.dataset.tex=tex;
    const display=el.classList.contains('math-display');
    // El número de una ecuación (	ag{3.1}) va en su propia columna: en el celular no tapa la fórmula
    const m=display&&tex.match(/\\tag\{([^{}]*)\}\s*$/);
    let destino=el;
    if(m){el.textContent='';el.classList.add('con-numero');
      destino=document.createElement('span');destino.className='formula';
      const n=document.createElement('span');n.className='eq-num';n.textContent='('+m[1]+')';
      el.append(destino,n);}
    try{katex.render(m?tex.slice(0,m.index):tex,destino,{displayMode:display,throwOnError:false,output:'htmlAndMathml'});}
    catch(err){destino.textContent=tex;}
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>renderMath());else renderMath();

window.Lab={$,tok,fmt,short,num,canvasWidget,frame,curve,seg,ring,dot,arrow,label,hexRgb,lerp,bindOut,wide,renderMath};
})();
