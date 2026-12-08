const $=s=>document.querySelector(s);
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let lang=load('lang','uz'),fav=load('fav',[]),cart=load('cart',[]),sort='';
const t=k=>TR[lang][k],P=id=>PRODUCTS.find(p=>p.id==id);
const money=n=>n?n.toLocaleString('ru-RU')+' so‘m':t('ask');
const opts=(p,s)=>p.sizes.map(v=>`<option value="${v}"${v==s?' selected':''}>${v} ml</option>`).join('');
const step=(q,a)=>`<span><button type="button" data-${a}="-1">−</button> <b>${q}</b> <button type="button" data-${a}="1">+</button></span>`;
const card=p=>`<article class="card" data-id="${p.id}" data-q="1">
<img class="pic" loading="lazy" src="${p.img}" alt="${p.name}"><button class="heart" data-fav aria-label="${t('fav')}">${fav.includes(p.id)?'♥':'♡'}</button>
<small>${p.brand} ${t(p.gender)}</small><h3>${p.name}</h3>${p.check?`<small>⚠ ${t('check')}</small>`:''}
<div class="row"><select class="sz" aria-label="${t('size')}">${opts(p,p.sizes[0])}</select>${step(1,'n')}</div>
<div class="price"></div><button class="main" data-add>${t('add')}</button><button data-more>${t('details')}</button></article>`;
function price(c){const p=P(c.dataset.id),s=c.querySelector('.sz').value,q=+c.dataset.q;
c.querySelector('.price').innerHTML=(p.old[s]?`<s>${money(p.old[s]*q)}</s> `:'')+`<b>${money(p.prices[s]*q||0)}</b>`}
const filters={women:p=>p.gender=='w',men:p=>p.gender=='m',all:()=>true,new:p=>p.isNew,sale:p=>Object.keys(p.old).length,fav:p=>fav.includes(p.id)};
const grid=a=>a.length?`<div class="grid">${a.map(card).join('')}</div>`:`<p>${t('empty')}</p>`;
const sec=(h,a)=>a.length?`<section><h2>${t(h)}</h2>${grid(a.slice(0,8))}</section>`:'';
function render(){
const h=location.hash.slice(1),r=filters[h]?h:'home',q=$('#q').value.trim().toLowerCase();
document.documentElement.lang=lang=='cy'?'uz-Cyrl':lang;
$('#nav').innerHTML=['home',...Object.keys(filters)].map(k=>`<a href="#${k}" class="${k==r?'on':''}">${t(k)}</a>`).join('');
$('#q').placeholder=t('search');count();
if(r=='home'&&!q){$('#main').innerHTML=`<div class="hero"><div><p class="logo">ATIRSHOP</p><h1>${t('hero')}</h1><p>${t('sub')}</p><a href="#all"><button class="main">${t('shop')}</button></a></div><img src="${P(4).img}" alt="Miss Dior"></div>`
+sec('popular',PRODUCTS.filter(p=>p.popular))+sec('women',PRODUCTS.filter(filters.women))+sec('men',PRODUCTS.filter(filters.men))+sec('new',PRODUCTS.filter(filters.new))+sec('best',PRODUCTS.filter(p=>p.best))+sec('sale',PRODUCTS.filter(filters.sale))}
else{const k=r=='home'?'all':r;let a=PRODUCTS.filter(filters[k]).filter(p=>(p.name+' '+p.brand).toLowerCase().includes(q));
const val=p=>p.prices[p.sizes[0]];
if(sort)a.sort((x,y)=>!val(x)-!val(y)||(val(x)-val(y))*sort);
$('#main').innerHTML=`<h2>${t(k)} (${a.length})</h2><p><select id="sort"><option value="">${t('sort')}</option><option value="1">${t('asc')}</option><option value="-1">${t('desc')}</option></select></p>`+grid(a);$('#sort').value=sort}
document.querySelectorAll('.card').forEach(price);
$('#foot').innerHTML=`<p class="logo">ATIRSHOP</p>`+[['about','aboutT'],['delivery','deliveryT'],['privacy','privacyT']].map(([a,b])=>`<details><summary>${t(a)}</summary><p>${t(b)}</p></details>`).join('')+`<p>${t('contact')}: +998 __ ___ __ __ · Telegram · Instagram</p><small>© 2026 Atirshop</small>`}
function count(){const b=$('#cartBtn');b.textContent=`🛒 ${cart.reduce((s,i)=>s+i.qty,0)}`;b.setAttribute('aria-label',t('cart'))}
function add(id,size,qty){const i=cart.find(i=>i.id==id&&i.size==size);i?i.qty=Math.min(99,i.qty+qty):cart.push({id,size,qty});save('cart',cart);count();const b=$('#cartBtn');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
const close=()=>`<button type="button" data-close>✕ ${t('close')}</button>`;
let draft={};
function showCart(){
const sum=cart.reduce((s,i)=>s+(P(i.id).prices[i.size]||0)*i.qty,0),unk=cart.some(i=>!P(i.id).prices[i.size]);
$('#dlg').innerHTML=close()+`<h2>${t('cart')}</h2>`+(cart.length?cart.map((i,n)=>{const p=P(i.id);return`<div class="item" data-i="${n}"><img src="${p.img}" alt=""><div><b>${p.brand} ${p.name}</b><div class="row"><select class="csz">${opts(p,i.size)}</select>${step(i.qty,'c')}<button data-del>${t('remove')}</button></div>${money((p.prices[i.size]||0)*i.qty)}</div></div>`}).join('')
+`<h3>${t('total')}: ${money(sum)}${unk&&sum?' + '+t('ask'):''}</h3><form id="form" novalidate>`+['name','phone','region','city','address','comment'].map(k=>`<input name="${k}" placeholder="${t(k)}" aria-label="${t(k)}" maxlength="300">`).join('')+`<input name="website" hidden><button class="main">${t('order')}</button><p id="msg" role="alert"></p></form>`:`<p>${t('empty')}</p>`);
for(const k in draft){const f=$(`#dlg [name=${k}]`);if(f)f.value=draft[k]}
if(!$('#dlg').open)$('#dlg').showModal()}
document.addEventListener('click',e=>{
const b=e.target.closest('button,nav a');if(!b)return;const d=b.dataset,c=b.closest('.card'),it=b.closest('.item');
if(b.matches('nav a'))$('#nav').classList.remove('open');
if(b.id=='burger')$('#nav').classList.toggle('open');
if(b.id=='theme')save('dark',document.documentElement.classList.toggle('dark'));
if(b.id=='cartBtn')showCart();
if('close' in d)$('#dlg').close();
if(d.n){c.dataset.q=Math.max(1,Math.min(99,+c.dataset.q+ +d.n));c.querySelector('b').textContent=c.dataset.q;price(c)}
if('add' in d)add(+c.dataset.id,+c.querySelector('.sz').value,+c.dataset.q);
if('fav' in d){const id=+c.dataset.id;fav=fav.includes(id)?fav.filter(x=>x!=id):[...fav,id];save('fav',fav);render()}
if('more' in d){const p=P(c.dataset.id);$('#dlg').innerHTML=close()+`<img class="pic" src="${p.img}" alt=""><h2>${p.brand} ${p.name}</h2><p>${t(p.gender)} · ${p.sizes.join(', ')} ml</p><p>${p.note}</p>`;$('#dlg').showModal()}
if(it&&(d.c||'del' in d)){const i=cart[it.dataset.i];d.c?i.qty=Math.max(1,Math.min(99,i.qty+ +d.c)):cart.splice(it.dataset.i,1);save('cart',cart);count();showCart()}});
document.addEventListener('change',e=>{const x=e.target;
if(x.matches('.sz'))price(x.closest('.card'));
if(x.matches('.csz')){cart[x.closest('.item').dataset.i].size=+x.value;save('cart',cart);showCart()}
if(x.id=='sort'){sort=+x.value||'';render()}
if(x.id=='lang'){lang=x.value;save('lang',lang);render()}});
document.addEventListener('input',e=>{if(e.target.id=='q')render();if(e.target.form?.id=='form')draft[e.target.name]=e.target.value});
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f)),m=$('#msg'),b=f.querySelector('.main');
if(['name','region','city','address'].some(k=>v[k].trim().length<2)||!/^\+?998\d{9}$/.test(v.phone.replace(/[\s()-]/g,'')))return m.textContent=t('invalid');
b.disabled=true;m.textContent=t('sending');
try{const r=await fetch('/api/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...v,items:cart})}),j=await r.json();if(!r.ok||!j.ok)throw 0;
cart=[];draft={};save('cart',cart);count();$('#dlg').innerHTML=close()+`<h2>✓ ${t('success')}: #${j.number}</h2>`}
catch{m.textContent=t('fail');b.disabled=false}});
addEventListener('hashchange',()=>{$('#q').value='';render();scrollTo(0,0)});
if(load('dark',false))document.documentElement.classList.add('dark');
cart=cart.filter(i=>P(i.id));$('#lang').value=lang;render();
