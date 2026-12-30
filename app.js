{
const $=id=>document.getElementById(id), POSTS=window.POSTS;
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt)e.textContent=txt;return e};
const espera=ms=>new Promise(r=>setTimeout(r,quieto?0:ms));

/* ---------- Contenido de la galería: título de cada publicación ---------- */
const CAPITULOS=[
 {fecha:'Marzo y abril',t:'Empezamos siendo familia',p:'Domingos a las 3:30 en la parroquia San Francisco de Asís, y una Semana Santa en la que la iglesia fue la casa.',
  f:[['DVyT_QXEWtv','Somos familia'],['DWvQor_jkbc','Semana Santa']]},
 {fecha:'Octubre',t:'800 años del tránsito de San Francisco',p:'Una noche de oración, procesión y teatro junto a las hermanas clarisas.',
  f:[['DeDDAGtRr6w','Francisco, 800 años'],['DeD75mju9UU','¡Viva San Francisco de Asís!'],['DeRwUXCOFFF','La noche con las clarisas']]},
 {fecha:'Octubre',t:'Nuestro primer Domingo de Adoración',p:'Dejamos a los pies de Jesús las cargas y hablamos de fraternidad.',
  f:[['DeqKEw5DKfE','Domingo de Adoración']]},
 {fecha:'Octubre y noviembre',t:'Lectio Divina',p:'Domingo a domingo, el Evangelio contado por nosotros mismos.',
  f:[['DeWuZF9v6mC','Muchos son los llamados'],['DeoolYizn4z','A Dios lo que es de Dios'],['De6o798TXrD','Lo más importante para Dios'],['DfNZHWrhj_y','Las Bienaventuranzas'],['Dff_mipz9Qk','Las diez vírgenes']]},
 {fecha:'Octubre y noviembre',t:'Servir también es reírse',p:'Eran las siete y nadie se quería ir. Ningún fray salió lastimado.',
  f:[['DeSX1d8N0fX','No se puede faltar a la reunión'],['DezrCGbBB7x','Lo que se necesita para servir'],['DfIGMQlhbbI','La vida con jóvenes'],['DfdJoX1O1e6','Ya son las 7 p. m.'],['DfuekRIzwkU','Cada quien con su talento']]},
 {fecha:'Navidad',t:'Ensancha el espacio de tu tienda',p:'El lema de la parroquia para esta Navidad, tomado de Isaías 54, 2.',
  f:[['DgYJWvoBqHG','El lema de Navidad'],['Dg-uSh8y4IT','Un espacio para el amor'],['DhYFQ5yhQJ1','En esta Navidad']]},
 {fecha:'Diciembre',t:'La despedida',p:'Cena navideña, regalos, salchipapa y el último encuentro del año con Fray Faiber.',
  f:[['DhNvNOcsZ4T','Salchipapa navideña'],['DhNzKBmFuy-','Cena navideña y despedida']]}
];
const MENSAJES=[['DVbTuMYjjmC','¿Quiénes somos?'],['Dd6PWDHkaNo','La perfecta alegría'],['Dd822bDkZy-','Somos del Señor'],['Dd_5ALrkb-V','Alabando a Dios'],['DeA-4xhtiMz','Dos días con Francisco'],['DeCUz20EbaY','800 años de una semilla'],['DeZdgH8FJmp','Frases de San Carlo Acutis'],['DfA8THVEWK3','El Espíritu de Asís'],['DfNsWSZlBbi','Santos franciscanos'],['Dfrh1cFDNTn','Siete invitaciones del Papa León XIV'],['DgDdoBPpZwr','Cristo Rey'],['DgqYet0Ja7S','Día de las Velitas'],['DgqadmNEYT2','Inmaculada Concepción'],['DhQ1CrbEQL5','El Centenario'],['DhYUnkMBgKv','Feliz Navidad']];

const lista=[];                                   // orden del visor
const alta=(cod,titulo)=>POSTS[cod].m.map((m,i)=>{lista.push({cod,titulo,m,i,n:POSTS[cod].m.length});return lista.length-1});
const boton=(k,marca)=>{const x=lista[k],b=el('button','f');b.type='button';
  b.style.aspectRatio=x.m[1]+'/'+x.m[2];b.setAttribute('aria-label','Ampliar: '+x.titulo+(x.n>1&&!marca?`, foto ${x.i+1}`:''));
  const im=el('img');im.loading='lazy';im.decoding='async';im.width=x.m[1];im.height=x.m[2];im.alt='';im.src=`fotos/${x.m[0]}-m.webp`;b.append(im);
  if(marca)b.append(el('span','marca',marca));b.onclick=()=>abrirVisor(k,b);return b};

const NUDO='<svg class="nudo" viewBox="0 0 30 44" aria-hidden="true"><path d="M8 5C16 0 27 4 26 12C27 18 27 28 25 34C22 43 8 44 5 35C2 27 2 13 8 5Z" fill="#d9b377"/><path d="M4 16C11 9 20 9 27 14M3 25C11 17 20 17 27 23M5 34C12 26 20 26 26 32" fill="none" stroke="#8a5a2e" stroke-width="2.5" stroke-linecap="round"/><path d="M8 5C4 13 4 27 7 36" fill="none" stroke="#f6e3c1" stroke-width="2.5" stroke-linecap="round"/></svg>';
const grupos=[];
for(const c of CAPITULOS){
  const ks=c.f.flatMap(([cod,t])=>alta(cod,t)), s=el('section','capitulo'+(ks.length<4?' junto':''));
  s.innerHTML=NUDO;                                // solo el adorno fijo
  const h=el('header');h.append(el('p','fecha',c.fecha),el('h3','',c.t),el('p','',c.p));
  const caja=el('div','fotos'), bs=ks.map(k=>boton(k));
  grupos.push({caja,bs,ks});s.append(h,caja);$('camino').append(s);
}
for(const [cod,t] of MENSAJES){const ks=alta(cod,t);$('tira').append(boton(ks[0],ks.length>1?ks.length+' imágenes':''))}

/* Filas a la misma altura: cada foto crece según su proporción */
let angosto=null;
const acomodar=()=>{const a=innerWidth<700;if(a===angosto)return;angosto=a;
  for(const {caja,bs,ks} of grupos){caja.replaceChildren();let i=0;
    while(i<bs.length){const q=bs.length-i,n=!a?q:q===3?3:Math.min(2,q),l=el('div','linea');
      for(let j=0;j<n;j++,i++){const m=lista[ks[i]].m;bs[i].style.flex=`${m[1]/m[2]} 1 0`;bs[i].style.setProperty('--i',j);l.append(bs[i])}
      caja.append(l)}}};
acomodar();addEventListener('resize',acomodar);

/* Aparición de las fotos */
if(!quieto&&'IntersectionObserver'in window){
  const ver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('espera');ver.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  for(const g of grupos)for(const b of g.bs){b.classList.add('espera');ver.observe(b)}
}
/* El cordón avanza con la lectura */
const cuerda=document.querySelector('.cordon');let pide=0;
const avanzar=()=>{pide=0;const r=cuerda.getBoundingClientRect();cuerda.style.setProperty('--p',quieto?1:Math.max(0,Math.min(1,(innerHeight*.72-r.top)/r.height)).toFixed(4))};
addEventListener('scroll',()=>{if(!pide)pide=requestAnimationFrame(avanzar)},{passive:true});addEventListener('resize',avanzar);avanzar();

const mover=d=>$('tira').scrollBy({left:d*$('tira').clientWidth*.7,behavior:quieto?'auto':'smooth'});
$('atras').onclick=()=>mover(-1);$('adelante').onclick=()=>mover(1);

/* ---------- Visor ---------- */
const visor=$('visor');let actual=0,origen=null;
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const pintar=(k,dir)=>{actual=(k+lista.length)%lista.length;const x=lista[actual],p=POSTS[x.cod],[,m,d]=p.f.split('-');
  const im=$('v-img');im.width=x.m[1];im.height=x.m[2];im.src=`fotos/${x.m[0]}.webp`;im.alt=x.titulo;
  $('v-titulo').textContent=x.titulo;$('v-fecha').textContent=`${+d} de ${MES[m-1]}${x.n>1?`, foto ${x.i+1} de ${x.n}`:''}`;
  $('v-texto').textContent=p.c;$('v-enlace').href='https://www.instagram.com/'+p.l+'/';document.querySelector('.pie').scrollTop=0;
  if(dir&&!quieto)im.animate([{opacity:0,transform:`translateX(${dir*60}px)`},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.7,.2,1)'});
  new Image().src=`fotos/${lista[(actual+1)%lista.length].m[0]}.webp`};
const abrirVisor=(k,b)=>{origen=b;const de=b.getBoundingClientRect();pintar(k,0);visor.showModal();document.documentElement.style.overflow='hidden';
  if(quieto)return;const a=$('v-img').getBoundingClientRect();
  if(a.width)$('v-img').animate([{transformOrigin:'0 0',transform:`translate(${de.left-a.left}px,${de.top-a.top}px) scale(${de.width/a.width},${de.height/a.height})`},{transformOrigin:'0 0',transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.7,.2,1)'});
  document.querySelector('.pie').animate([{opacity:0},{opacity:0,offset:.4},{opacity:1}],700)};
visor.addEventListener('close',()=>{document.documentElement.style.overflow='';origen?.focus({preventScroll:true})});
$('v-cerrar').onclick=()=>visor.close();$('v-ant').onclick=()=>pintar(actual-1,-1);$('v-sig').onclick=()=>pintar(actual+1,1);
visor.addEventListener('keydown',e=>{if(e.key==='ArrowRight')pintar(actual+1,1);if(e.key==='ArrowLeft')pintar(actual-1,-1)});
visor.addEventListener('click',e=>{if(e.target.classList.contains('foto'))visor.close()});
let x0=null;const zona=document.querySelector('.foto');
zona.addEventListener('touchstart',e=>{x0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
zona.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>45)pintar(actual+(d<0?1:-1),d<0?1:-1);x0=null});

/* ---------- La carta: va cifrada, el texto no está en esta página ---------- */
const mesa=$('mesa'),llave=$('llave'),aviso=$('aviso'),bin=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
$('sello').onclick=()=>{llave.classList.add('lista');llave.inert=false;$('sello').setAttribute('aria-expanded','true');$('clave').focus({preventScroll:true});llave.scrollIntoView({block:'nearest',behavior:quieto?'auto':'smooth'})};
$('ver').onclick=()=>{const v=$('clave').type==='password';$('clave').type=v?'text':'password';$('ver').textContent=v?'Ocultar':'Mostrar';$('ver').setAttribute('aria-pressed',v)};
const descifrar=async clave=>{const C=window.CARTA,s=crypto.subtle;
  const base=await s.importKey('raw',new TextEncoder().encode(clave.normalize('NFKC').replace(/\s+/g,'').toLowerCase()),'PBKDF2',false,['deriveKey']);
  const k=await s.deriveKey({name:'PBKDF2',salt:bin(C.sal),iterations:C.n,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
  return new TextDecoder().decode(await s.decrypt({name:'AES-GCM',iv:bin(C.iv)},k,bin(C.c)))};
llave.onsubmit=async e=>{e.preventDefault();if($('abrir').disabled)return;
  if(!window.crypto?.subtle){aviso.textContent='Este navegador no puede abrir la carta desde aquí. Pruebe con Chrome o Edge.';return}
  $('abrir').disabled=true;aviso.textContent='Probando la contraseña…';let t;
  try{t=await descifrar($('clave').value)}catch{
    $('abrir').disabled=false;aviso.textContent='Esa no es la contraseña. Revísela e intente otra vez.';
    llave.classList.remove('sacude');void llave.offsetWidth;llave.classList.add('sacude');$('clave').select();return}
  aviso.textContent='';$('clave').blur();llave.inert=true;
  $('texto').replaceChildren(...t.split(/\n+/).map((x,i)=>{const f=/^-\s*/.test(x),p=el('p',f?'firma':'',x.replace(/^-\s*/,''));p.style.setProperty('--i',Math.min(i,7));return p}));
  $('intro-carta').scrollIntoView({block:'start',behavior:quieto?'auto':'smooth'});
  mesa.classList.add('abierta');await espera(2500);mesa.classList.add('fuera');await espera(500);
  mesa.hidden=true;$('intro-carta').hidden=true;$('hoja').hidden=false;
  $('hoja').scrollIntoView({block:'start',behavior:'instant'});$('hoja').focus({preventScroll:true})};
$('guardar').onclick=()=>{$('hoja').hidden=true;$('texto').replaceChildren();mesa.hidden=false;$('intro-carta').hidden=false;mesa.classList.remove('abierta','fuera');
  llave.classList.remove('lista');$('clave').value='';$('abrir').disabled=false;$('sello').setAttribute('aria-expanded','false');
  $('carta').scrollIntoView({behavior:'instant'});$('sello').focus({preventScroll:true})};

/* ---------- Polvo de luz en la portada ---------- */
const lienzo=$('polvo'),g=lienzo.getContext('2d');
if(g&&!quieto){let W,H,vivo=true,cuadro=0;
  const P=Array.from({length:46},()=>({x:Math.random(),y:Math.random(),r:.7+Math.random()*2.1,v:.012+Math.random()*.03,f:Math.random()*6.3}));
  const medir=()=>{const d=Math.min(devicePixelRatio||1,2);W=lienzo.clientWidth;H=lienzo.clientHeight;lienzo.width=W*d;lienzo.height=H*d;g.setTransform(d,0,0,d,0,0)};
  let antes=0;const dibujar=t=>{const dt=Math.min(.05,(t-antes)/1000);antes=t;g.clearRect(0,0,W,H);g.fillStyle='#ffdf9f';
    for(const p of P){p.y-=p.v*dt;if(p.y<-.02){p.y=1.02;p.x=Math.random()}
      g.globalAlpha=.18+.42*(.5+.5*Math.sin(t/900+p.f));g.beginPath();g.arc((p.x+Math.sin(t/4000+p.f)*.012)*W,p.y*H,p.r,0,7);g.fill()}
    cuadro=vivo?requestAnimationFrame(dibujar):0};
  medir();addEventListener('resize',medir);
  const mira=new IntersectionObserver(([e])=>{vivo=e.isIntersecting;if(vivo&&!cuadro)cuadro=requestAnimationFrame(dibujar)});mira.observe(lienzo)}
}
