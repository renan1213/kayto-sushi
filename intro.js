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
  const n=innerWidth<600?9:16;
  for(let i=0;i<n;i++){const p=document.createElement('span');p.className='petal';p.style.cssText=`--l:${r(0,100).toFixed(1)}%;--s:${r(9,17).toFixed(1)}px;--d:${r(9,16).toFixed(1)}s;--dl:${(-r(0,14)).toFixed(1)}s;--x:${r(-18,18).toFixed(1)}vw`;pet.appendChild(p)}
  // cardápio acompanha o mouse (suave)
  const book=qs('#inBook');let opened=false;
  addEventListener('pointermove',e=>{if(opened||e.pointerType==='touch')return;book.style.setProperty('--px',(e.clientX/innerWidth*2-1).toFixed(3));book.style.setProperty('--py',(e.clientY/innerHeight*2-1).toFixed(3))},{passive:true});
  const openMenu=()=>{
    if(opened)return;opened=true;tOpen=performance.now();
    // centraliza e ajusta a página aberta em qualquer tela
    const rc=book.getBoundingClientRect(),w=book.offsetWidth,h=book.offsetHeight;
    const s=Math.min(1,innerWidth*.9/(2*w),innerHeight*.8/h);
    book.style.setProperty('--s',s.toFixed(3));
    book.style.setProperty('--tx',(innerWidth/2-(rc.left+rc.width/2)+s*w/2).toFixed(1)+'px');
    book.style.setProperty('--ty',(innerHeight/2-(rc.top+rc.height/2)).toFixed(1)+'px');
    book.style.setProperty('--px',0);book.style.setProperty('--py',0);
    intro.classList.add('open');
    setTimeout(()=>intro.classList.add('flip'),2600);
    setTimeout(()=>{const st=qs('#inStage').getBoundingClientRect();qs('#inStage').style.transformOrigin=(innerWidth/2-st.left)+'px '+(innerHeight/2-st.top)+'px';intro.classList.add('zoom')},4000);
    setTimeout(finish,4700);
  };
  qs('#inOpen').addEventListener('click',openMenu);book.addEventListener('click',openMenu);
  const t0=()=>performance.now();let tOpen=0;intro.addEventListener('click',()=>{if(opened&&tOpen&&performance.now()-tOpen>900)finish()});
  addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openMenu()}});
}else{intro&&intro.remove();ready()}

// nav com sombra ao rolar
const nav=qs('.site-nav');addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>8),{passive:true});

