import {bentoPhoto} from './bento.js';
const INTRO_ONCE=false; // true = mostra a abertura só 1 vez por aba/sessão
const html=document.documentElement, qs=s=>document.querySelector(s);
const seen=INTRO_ONCE&&sessionStorage.getItem('kayto.intro');
const intro=qs('#intro');
function ready(){html.classList.remove('intro-on');document.body.classList.add('site-ready')}
function finish(){if(!intro||intro.dataset.done)return;intro.dataset.done=1;intro.classList.add('out');ready();setTimeout(()=>intro.remove(),900);try{INTRO_ONCE&&sessionStorage.setItem('kayto.intro','1')}catch{}}
if(intro&&!seen){
  const w={coldTop:['a0','a0','a0','a0'],coldBottom:['a15','a15','a15','a15'],a:['b0'],b:['b0'],c:['a20'],d:['a20']};
  qs('#inTray').innerHTML=bentoPhoto(w,{lead:true});
  intro.querySelectorAll('.bento-well img').forEach((im,i)=>im.style.setProperty('--i',i));
  // pétalas de sakura
  const pet=qs('#inPetals'),r=(a,b)=>a+Math.random()*(b-a);
  const n=innerWidth<600?8:14;
  for(let i=0;i<n;i++){const p=document.createElement('span');p.className='petal';p.style.cssText=`--l:${r(0,100).toFixed(1)}%;--s:${r(9,17).toFixed(1)}px;--d:${r(9,16).toFixed(1)}s;--dl:${(-r(0,14)).toFixed(1)}s;--x:${r(-18,18).toFixed(1)}vw`;pet.appendChild(p)}
  // cardápio acompanha o mouse (suave)
  const book=qs('#inBook');let opened=false;
  addEventListener('pointermove',e=>{if(opened||e.pointerType==='touch')return;book.style.setProperty('--px',(e.clientX/innerWidth*2-1).toFixed(3));book.style.setProperty('--py',(e.clientY/innerHeight*2-1).toFixed(3))},{passive:true});
  const openMenu=()=>{
    if(opened)return;opened=true;tOpen=performance.now();
    const rc=book.getBoundingClientRect(),w=book.offsetWidth,h=book.offsetHeight;
    // aberto em livro (2 páginas) se couber com folga; senão (celular em pé) mostra 1 página grande por vez
    const sSpread=Math.min(innerWidth*.92/(2*w),innerHeight*.8/h,1.3);
    const single=sSpread<.9;
    const s=single?Math.min(innerWidth*.94/w,innerHeight*.74/h,1.7):sSpread;
    const cx=innerWidth/2-(rc.left+rc.width/2),ty=innerHeight/2-(rc.top+rc.height/2);
    const tx=single?cx:cx+s*w/2;
    book.style.setProperty('--s',s.toFixed(3));
    book.style.setProperty('--tx',tx.toFixed(1)+'px');
    book.style.setProperty('--tx2',(tx+(single?s*w:0)).toFixed(1)+'px'); // no celular, desliza para a página da esquerda (Destaques)
    book.style.setProperty('--ty',ty.toFixed(1)+'px');
    book.style.setProperty('--px',0);book.style.setProperty('--py',0);
    const tFlip=single?2800:2600,tZoom=single?5200:4000,tEnd=tZoom+700;
    intro.style.setProperty('--dur',(tEnd/1000)+'s');
    intro.classList.add('open');
    setTimeout(()=>{intro.classList.add('flip');if(single)intro.classList.add('pan')},tFlip);
    setTimeout(()=>{const st=qs('#inStage').getBoundingClientRect();qs('#inStage').style.transformOrigin=(innerWidth/2-st.left)+'px '+(innerHeight/2-st.top)+'px';intro.classList.add('zoom')},tZoom);
    setTimeout(finish,tEnd);
  };
  qs('#inOpen').addEventListener('click',openMenu);book.addEventListener('click',openMenu);
  const t0=()=>performance.now();let tOpen=0;intro.addEventListener('click',()=>{if(opened&&tOpen&&performance.now()-tOpen>900)finish()});
  addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openMenu()}});
}else{intro&&intro.remove();ready()}

// nav com sombra ao rolar
const nav=qs('.site-nav');addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>8),{passive:true});

