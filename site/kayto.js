import {bentoPhoto} from './bento.js';
import {items, itemMap, currency} from './data.js';
const qs=s=>document.querySelector(s);
const products=[
 {id:'kayto-12',name:'Combinado Kayto',category:'Combinados',desc:'12 peças: 4 niguiris de salmão, 4 uramakis Philadelphia e 4 sashimis de salmão.',price:4990,art:['a0','a15','b0'],kind:'combo',wells:{coldTop:['a0','a0','a0','a0'],coldBottom:['a15','a15','a15','a15'],a:['b0'],b:['b0'],c:['b0'],d:['b0']}},
 {id:'hot-12',name:'Só Crocantes',category:'Combinados',desc:'12 peças: 4 hot rolls Philadelphia, 4 de camarão e 4 com tarê.',price:4690,art:['a20','a21','a23'],kind:'combo',wells:{coldTop:['a20','a20','a20','a20'],coldBottom:['a21','a21','a21','a21'],a:['a23'],b:['a23'],c:['a23'],d:['a23']}},
 {id:'mesa-20',name:'Mesa da Kayto',category:'Combinados',desc:'20 peças: niguiri e sashimi de salmão, uramaki Philadelphia, Califórnia e hot roll. Quentes à parte.',price:7790,art:['a0','a16','a20'],kind:'combo',wells:{coldTop:['a0','a0','a0','a0','b0','b0','b0','b0'],coldBottom:['a15','a15','a15','a15','a16','a16','a16','a16']},separate:'a20'},
 {id:'sashimi-5',name:'Sashimi de salmão',category:'Avulsos',desc:'Cinco fatias de salmão, com shoyu à parte.',price:2790,art:['b0']},
 {id:'niguiri-4',name:'Niguiri de salmão',category:'Avulsos',desc:'Quatro peças de salmão sobre arroz temperado.',price:1790,art:['a0']},
 {id:'phil-4',name:'Uramaki Philadelphia',category:'Avulsos',desc:'Quatro peças com salmão, cream cheese e gergelim.',price:1590,art:['a15']},
 ...items.filter(i=>i.kind==='temaki').map(i=>({id:i.id,name:i.name,category:'Temakis',desc:'Um cone de alga nori com arroz temperado.',price:i.price,art:[i.id]}))
];
const productsById=Object.fromEntries(products.map(p=>[p.id,p]));
const STORAGE='kayto.caixa.v1';
let order=[];
try{const saved=JSON.parse(localStorage.getItem(STORAGE)||'[]');if(Array.isArray(saved))order=saved.filter(x=>x&&typeof x.key==='string'&&typeof x.name==='string'&&Number.isInteger(x.price)&&x.price>=0&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=99&&Array.isArray(x.art));}catch{}
const box=qs('#orderBox');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(id,cls='')=>/^[a-z]\w*$/.test(id)?`<img class="${cls}" src="img/${id}.webp" alt="" loading="lazy">`:'';
let category='Todos', toast;
function notify(t){const el=qs('#status');el.textContent=t;clearTimeout(toast);toast=setTimeout(()=>{if(el.textContent===t)el.textContent=''},2500);}
const signature={coldTop:['a0','a1','a2'],coldBottom:['a15','a16','b5'],a:['a20'],b:['a21'],c:['e2'],d:['e1']};
qs('#leadBento').innerHTML=bentoPhoto(signature,{lead:true});
qs('#storyBento').innerHTML=bentoPhoto(signature);
function foodArt(p){
 if(!p.wells)return img(p.art[0],'menu-piece');
 return '<div class="menu-bento '+(p.separate?'with-side':'')+'">'+bentoPhoto(p.wells)+(p.separate?'<div class="hot-photo" aria-hidden="true">'+img('t0','hot-shell')+'<div class="hot-well">'+Array.from({length:4},()=>img(p.separate)).join('')+'</div></div>':'')+'</div>';
}
function renderMenu(){
 qs('#kayMenu').innerHTML=products.filter(p=>category==='Todos'||p.category===category).map((p,i)=>`<article class="menu-card" style="--card-delay:${Math.min(i,5)*36}ms"><div class="menu-art ${p.kind||'single'}">${foodArt(p)}</div><div class="menu-body"><p class="eyebrow">${p.category}</p><h3>${p.name}</h3><p>${p.desc}</p><div class="menu-bottom"><strong>${currency(p.price)}</strong><button type="button" class="kay-action yellow" data-buy="${p.id}" aria-label="Adicionar ${p.name} à caixa">Colocar na caixa</button></div></div></article>`).join('');
}
function persist(){try{localStorage.setItem(STORAGE,JSON.stringify(order));}catch{}}
function renderBox(){
 const count=order.reduce((sum,x)=>sum+x.qty,0);
 qs('#boxCount').textContent=count;
 qs('#openBox').setAttribute('aria-label',`Minha caixa, ${count} ${count===1?'item':'itens'}`);
 qs('#boxTotal').textContent=currency(order.reduce((sum,x)=>sum+x.price*x.qty,0));
 qs('#finishBox').disabled=!count;
 qs('#orderLines').innerHTML=order.length?order.map(x=>`<article class="box-line"><div class="box-mini">${img(x.art[0]||'r0')}</div><div><h3>${esc(x.name)}</h3>${x.desc?`<p>${esc(x.desc)}</p>`:''}<div class="box-qty"><button type="button" data-key="${esc(x.key)}" data-delta="-1" aria-label="${x.qty===1?'Remover':'Diminuir quantidade de'} ${esc(x.name)}">−</button><span>${x.qty}</span><button type="button" data-key="${esc(x.key)}" data-delta="1" aria-label="Aumentar quantidade de ${esc(x.name)}">+</button></div></div><strong>${currency(x.price*x.qty)}</strong></article>`).join(''):`<div class="empty-box">${img('t3')}<h3>Sua caixa está vazia</h3><p>Escolha algo do cardápio ou monte um combinado do seu jeito.</p></div>`;
}
function add(line){const badge=qs('#openBox');badge.classList.remove('box-pop');void badge.offsetWidth;badge.classList.add('box-pop');const existing=order.find(x=>x.key===line.key);if(existing)existing.qty=Math.min(99,existing.qty+1);else order.push({...line,qty:1});persist();renderBox();}
window.MypeddiMenuCart={addBuiltItem(payload){
 if(payload?.kind!=='sushi'||!Array.isArray(payload.items)||!payload.items.length)return {ok:false};
 const recipe=payload.items.filter(x=>itemMap[x.id]&&Number.isInteger(x.quantity)&&x.quantity>0);
 if(recipe.length!==payload.items.length)return {ok:false};
 const count=payload.options?.pieces?.length||0;
 const price=recipe.reduce((sum,x)=>sum+itemMap[x.id].price*x.quantity,0);
 const desc=recipe.map(x=>`${x.quantity}× ${itemMap[x.id].name}`).join(' · ');
 add({key:'custom-'+crypto.randomUUID(),name:`Seu combinado · ${count} peças`,desc,price,art:['r0'],recipe:payload.options});
 return {ok:true};
}};
qs('#menuTabs').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(!b)return;category=b.dataset.category;document.querySelectorAll('[data-category]').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));renderMenu();});
qs('#kayMenu').addEventListener('click',e=>{const b=e.target.closest('[data-buy]'),p=productsById[b?.dataset.buy];if(!p)return;add({key:p.id,name:p.name,desc:p.desc,price:p.price,art:p.art});notify(p.name+' foi pra sua caixa.');});
qs('#openBox').addEventListener('click',()=>{qs('#boxNote').textContent='Prévia: nenhum pedido é enviado ou cobrado.';if(!box.open)box.showModal();});
box.addEventListener('click',e=>{if(e.target===box)box.close();const b=e.target.closest('[data-delta]');if(!b)return;const n=order.findIndex(x=>x.key===b.dataset.key);if(n<0)return;order[n].qty=Math.min(99,order[n].qty+Number(b.dataset.delta));if(order[n].qty<=0)order.splice(n,1);persist();renderBox();const match=[...document.querySelectorAll('[data-delta]')].find(q=>q.dataset.key===b.dataset.key&&q.dataset.delta===b.dataset.delta);(match||qs('#orderBox header button')).focus({preventScroll:true});});
qs('#finishBox').addEventListener('click',()=>{if(order.length)qs('#boxNote').textContent='Pedido de teste pronto. Nenhum pedido foi enviado e não houve cobrança.';});
renderMenu();renderBox();
