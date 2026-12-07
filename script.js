{
const P=[
 {id:'t1',n:'담다 토트 미디엄',t:'tote',c:'#b5652b',p:189000,b:'베스트'},
 {id:'c1',n:'데일리 크로스백',t:'cross',c:'#7a2e2a',p:149000,b:''},
 {id:'b1',n:'시티 백팩',t:'back',c:'#33404f',p:239000,b:'신상'},
 {id:'t2',n:'담다 토트 라지',t:'tote',c:'#2e2a27',p:219000,b:''},
 {id:'c2',n:'미니 하프문 크로스',t:'cross',c:'#c98a4b',p:119000,b:'신상'},
 {id:'t3',n:'마켓 왁스 캔버스 토트',t:'tote',c:'#cdb88f',p:69000,b:''},
 {id:'b2',n:'롤탑 레더 백팩',t:'back',c:'#5b4433',p:259000,b:''},
 {id:'c3',n:'포켓 슬링백',t:'cross',c:'#4c5a3c',p:129000,b:''}
];
const TYPES=[['all','전체'],['tote','토트백'],['cross','크로스백'],['back','백팩']];
const won=n=>n.toLocaleString('ko-KR')+'원';
const shade=(h,a)=>{const n=parseInt(h.slice(1),16);return '#'+[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(a<0?v*(1+a):v+(255-v)*a))).toString(16).padStart(2,'0')).join('')};
function bag(t,c){
  const d=shade(c,-.32),l=shade(c,.3),f=shade(c,.08),k=shade(c,-.15);
  let s='<ellipse cx="100" cy="184" rx="74" ry="7" fill="#000" opacity=".16"/>';
  if(t==='tote'){
    s+=`<path d="M62 72C62 26 90 26 90 72M110 72C110 26 138 26 138 72" fill="none" stroke="${d}" stroke-width="7" stroke-linecap="round"/>
    <path d="M36 70H164L174 182H26Z" fill="${c}"/><path d="M132 70H164L174 182H142Z" fill="${d}" opacity=".5"/>
    <path d="M36 71H164" stroke="${l}" stroke-width="3"/><path d="M42 82H158" stroke="${l}" stroke-width="1.5" stroke-dasharray="4 4"/>
    <circle cx="62" cy="80" r="3" fill="#d9b25c"/><circle cx="90" cy="80" r="3" fill="#d9b25c"/><circle cx="110" cy="80" r="3" fill="#d9b25c"/><circle cx="138" cy="80" r="3" fill="#d9b25c"/>
    <rect x="86" y="118" width="28" height="14" rx="2" fill="none" stroke="${d}" stroke-width="1.5"/>`;
  }else if(t==='cross'){
    s+=`<path d="M42 96C38 6 162 6 158 96" fill="none" stroke="${d}" stroke-width="6"/>
    <rect x="34" y="86" width="132" height="96" rx="20" fill="${c}"/><path d="M124 86H146Q166 86 166 106V162Q166 182 146 182H124Z" fill="${d}" opacity=".45"/>
    <path d="M34 106Q34 86 54 86H146Q166 86 166 106V128Q100 156 34 128Z" fill="${f}"/><path d="M40 108Q40 92 56 92H144Q160 92 160 108V124Q100 148 40 124Z" fill="none" stroke="${l}" stroke-width="1.5" stroke-dasharray="4 4"/>
    <rect x="91" y="134" width="18" height="16" rx="3" fill="none" stroke="#d9b25c" stroke-width="3"/><path d="M36 100Q40 88 56 87H146" fill="none" stroke="${l}" stroke-width="2.5"/>`;
  }else{
    s+=`<path d="M84 42C84 20 116 20 116 42" fill="none" stroke="${d}" stroke-width="7" stroke-linecap="round"/>
    <path d="M40 62Q40 38 70 38H130Q160 38 160 62V180H40Z" fill="${c}"/><path d="M134 38Q160 38 160 62V180H134Z" fill="${d}" opacity=".45"/>
    <path d="M50 58H150" stroke="${l}" stroke-width="2" stroke-dasharray="5 4"/><path d="M46 52Q50 40 70 40H130" fill="none" stroke="${l}" stroke-width="2.5"/>
    <rect x="56" y="108" width="88" height="62" rx="12" fill="${k}"/><path d="M56 126H144" stroke="${d}" stroke-width="2"/><path d="M62 116H138" stroke="${l}" stroke-width="1.5" stroke-dasharray="4 4"/>
    <rect x="94" y="122" width="12" height="10" rx="2" fill="#d9b25c"/>`;
  }
  return s;
}
// hero scene
const hero=document.getElementById('hero');
let sc='<defs><linearGradient id="hw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky)"/><stop offset="1" stop-color="var(--wall)"/></linearGradient></defs><rect width="1000" height="420" fill="url(#hw)"/>';
sc+='<path d="M120 0H260L120 300H-20Z" fill="#fff" opacity=".18"/><path d="M330 0H420L280 300H190Z" fill="#fff" opacity=".12"/><path d="M760 0H900L760 300H620Z" fill="#fff" opacity=".14"/>';
sc+='<rect x="0" y="330" width="1000" height="90" fill="var(--wall)"/><rect x="0" y="322" width="1000" height="16" fill="#9a6a43"/><rect x="0" y="338" width="1000" height="14" fill="#6e4528"/><rect x="0" y="322" width="1000" height="3" fill="#c79a6c"/>';
sc+='<rect x="140" y="352" width="14" height="40" fill="#6e4528"/><rect x="846" y="352" width="14" height="40" fill="#6e4528"/>';
[['tote','#b5652b',250],['back','#33404f',500],['cross','#7a2e2a',750]].forEach(([t,c,x])=>{sc+=`<g transform="translate(${x-150} ${322-276}) scale(1.5)">${bag(t,c)}</g>`});
sc+='<g class="tag"><path d="M548 112V152" stroke="#2b2320" stroke-width="1.5"/><rect x="532" y="150" width="34" height="48" rx="5" fill="var(--acc)"/><circle cx="549" cy="160" r="3.5" fill="var(--sky)"/><path d="M540 176H558M540 184H552" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g>';
hero.innerHTML=sc;
// craft picture
let cs='<rect x="20" y="40" width="360" height="220" rx="28" fill="#b5652b"/><rect x="20" y="40" width="360" height="220" rx="28" fill="none" stroke="#5a2a12" stroke-width="10"/><path d="M40 180H360V232Q360 244 348 244H52Q40 244 40 232Z" fill="#8e4a22" opacity=".5"/><path d="M44 60H356" stroke="#d98a52" stroke-width="3"/>';
for(let i=0;i<14;i++){const x=46+i*22;cs+=`<path d="M${x} 214L${x+14} 206" stroke="${i<10?'#f3e2c8':'none'}" stroke-width="4" stroke-linecap="round"/><circle cx="${x+18}" cy="210" r="2" fill="#5a2a12"/>`}
cs+='<path d="M266 208C300 160 300 120 330 96" fill="none" stroke="#f3e2c8" stroke-width="3"/><path d="M262 214L350 70" stroke="#e8edf1" stroke-width="6" stroke-linecap="round"/><path d="M265 210L348 74" stroke="#9aa6af" stroke-width="2"/><ellipse cx="344" cy="80" rx="3" ry="6" transform="rotate(32 344 80)" fill="#5a2a12"/>';
document.getElementById('craftsvg').innerHTML=cs;
// shop
let filt='all',sort='new',cart={};
try{cart=JSON.parse(localStorage.getItem('damda-cart')||'{}')||{}}catch(e){cart={}}
const fbox=document.getElementById('filters'),grid=document.getElementById('grid');
function renderFilters(){fbox.innerHTML=TYPES.map(([k,v])=>`<button class="chip" data-f="${k}" aria-pressed="${k===filt}">${v}</button>`).join('')}
function renderGrid(){
  let list=P.filter(p=>filt==='all'||p.t===filt);
  if(sort==='low')list=[...list].sort((a,b)=>a.p-b.p);
  if(sort==='high')list=[...list].sort((a,b)=>b.p-a.p);
  grid.innerHTML=list.map(p=>`<article class="item"><div class="pic">${p.b?`<span class="badge">${p.b}</span>`:''}<svg viewBox="0 0 200 200" aria-hidden="true">${bag(p.t,p.c)}</svg></div>
  <h3>${p.n}</h3><div class="meta"><span>${TYPES.find(x=>x[0]===p.t)[1]}</span><span class="price">${won(p.p)}</span></div>
  <button class="add${cart[p.id]?' done':''}" data-add="${p.id}">${cart[p.id]?'담았어요 · '+cart[p.id]+'개':'장바구니 담기'}</button></article>`).join('');
}
const root=document.getElementById('cartwrap'),drawer=document.getElementById('drawer');
function save(){try{localStorage.setItem('damda-cart',JSON.stringify(cart))}catch(e){}}
function renderCart(){
  const ids=Object.keys(cart).filter(id=>cart[id]>0&&P.some(p=>p.id===id));
  const n=ids.reduce((s,id)=>s+cart[id],0);
  document.getElementById('count').textContent=n;
  const lines=document.getElementById('lines');
  lines.innerHTML=ids.length?ids.map(id=>{const p=P.find(x=>x.id===id);return `<li><div class="mini"><svg viewBox="0 0 200 200" aria-hidden="true">${bag(p.t,p.c)}</svg></div><div><b>${p.n}</b><div class="qty"><button data-q="${id}" data-d="-1" aria-label="${p.n} 하나 빼기">−</button><span>${cart[id]}</span><button data-q="${id}" data-d="1" aria-label="${p.n} 하나 더하기">+</button></div></div><span class="price">${won(p.p*cart[id])}</span></li>`}).join(''):'<li class="empty" style="display:block">아직 담은 가방이 없어요.</li>';
  const sub=ids.reduce((s,id)=>s+P.find(x=>x.id===id).p*cart[id],0),ship=sub===0||sub>=50000?0:3000;
  document.getElementById('sub').textContent=won(sub);
  document.getElementById('ship').textContent=ship?won(ship):'무료';
  document.getElementById('tot').textContent=won(sub+ship);
  document.getElementById('order').disabled=!ids.length;
}
function setOpen(o){root.classList.toggle('open',o);drawer.setAttribute('aria-hidden',!o);if(o)document.getElementById('cartClose').focus();document.getElementById('omsg').textContent=''}
fbox.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;filt=b.dataset.f;renderFilters();renderGrid()});
document.getElementById('sort').addEventListener('change',e=>{sort=e.target.value;renderGrid()});
grid.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const id=b.dataset.add;cart[id]=(cart[id]||0)+1;save();renderGrid();renderCart()});
document.getElementById('lines').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const id=b.dataset.q;cart[id]=Math.max(0,(cart[id]||0)+Number(b.dataset.d));if(!cart[id])delete cart[id];save();renderCart();renderGrid()});
document.getElementById('cartOpen').addEventListener('click',()=>setOpen(true));
document.getElementById('cartClose').addEventListener('click',()=>{setOpen(false);document.getElementById('cartOpen').focus()});
document.getElementById('veil').addEventListener('click',()=>setOpen(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('open'))setOpen(false)});
document.getElementById('order').addEventListener('click',()=>{document.getElementById('omsg').textContent='예시 페이지라 실제 주문과 결제는 진행되지 않아요.'});
document.getElementById('nform').addEventListener('submit',e=>{e.preventDefault();const v=document.getElementById('email').value.trim(),m=document.getElementById('nmsg');
  m.textContent=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?'예시 페이지라 실제로 등록되진 않아요. 입력한 주소: '+v:'이메일 주소를 다시 확인해 주세요.'});
renderFilters();renderGrid();renderCart();
}
