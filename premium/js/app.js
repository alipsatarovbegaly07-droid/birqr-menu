/* Языки, меню, заказ, карточки, галерея зала */
{
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const get=(k,v)=>{try{return JSON.parse(localStorage.getItem('ot-'+k))??v}catch{return v}},put=(k,v)=>{try{localStorage.setItem('ot-'+k,JSON.stringify(v))}catch{}};
let L=get('lang',{ky:0,ru:1,en:2,tr:3,de:4}[(navigator.language||'ru').slice(0,2)]??1),cart=get('cart',{}),view='';
const t=k=>TEXT[k][L],money=(v,l=L)=>v.toLocaleString('ru-RU')+' '+TEXT.som[l],by=id=>DISHES.find(d=>d.id===id);
const lines=()=>DISHES.filter(d=>cart[d.id]),cnt=()=>lines().reduce((a,d)=>a+cart[d.id],0),sum=()=>lines().reduce((a,d)=>a+d.pr*cart[d.id],0);
const ctl=d=>cart[d.id]?`<span class="step"><button data-a="dec" data-i="${d.id}" aria-label="−1 ${d.nm[L]}">−</button><b>${cart[d.id]}</b><button data-a="inc" data-i="${d.id}" aria-label="+1 ${d.nm[L]}">+</button></span>`:`<button class="add" data-a="inc" data-i="${d.id}" aria-label="${t('add')}: ${d.nm[L]}">${t('add')}</button>`;
const list=a=>a.map(k=>ING[k][L]).join(', ');
const card=(d,wide)=>`<article class="card" data-id="${d.id}"><div class="in">
<div class="f"><img src="${PHOTO(d.img,wide?1100:700,wide?700:860)}" alt="${d.nm[L]}" loading="lazy"><button class="flipper" data-a="flip" aria-label="${t('more')}: ${d.nm[L]}"></button><span class="more">${t('more')}</span>
<div class="cap"><h4>${d.nm[L]}</h4><p>${d.ds[L]}, ${d.w} ${t(d.u)}</p><div class="row"><span class="price">${money(d.pr)}</span><span data-c="${d.id}">${ctl(d)}</span></div></div></div>
<div class="b" inert><h4>${d.nm[L]}</h4><dl><dt>${t('ing')}</dt><dd>${list(d.ing)}</dd><dt>${t('al')}</dt><dd>${d.al.length?list(d.al):t('none')}</dd></dl>
<div class="nut">${['k','p','f','c'].map((k,i)=>`<span><b>${d.n[i]}</b>${t(k)}</span>`).join('')}</div>
<div class="row"><button class="ghost" data-a="flip">${t('back')}</button><span data-c="${d.id}">${ctl(d)}</span></div></div></div></article>`;

const draw=()=>{
document.documentElement.lang=['ky','ru','en','tr','de'][L];
$$('[data-t]').forEach(e=>{e.textContent=t(e.dataset.t)});
$('#tabs').innerHTML=Object.keys(CATS).map(c=>`<a href="#${c}">${CATS[c][L]}</a>`).join('');
$('#list').innerHTML=Object.keys(CATS).map(c=>{const l=DISHES.filter(d=>d.cat===c);return `<section class="cat" id="${c}"><h3>${CATS[c][L]}</h3><div class="grid ${l.length===5?'five':''}">${l.map((d,i)=>card(d,l.length===5&&!i)).join('')}</div></section>`}).join('');
$('#bPrice').textContent=money(by('dbl').pr);$('#bCtl').dataset.c='dbl';$('#bCtl').innerHTML=ctl(by('dbl'));
bar();dispatchEvent(new CustomEvent('lang',{detail:L}));spy()};
const bar=()=>{$('#bar').hidden=!cnt();$('#barL').textContent=t('order')+' · '+cnt();$('#barS').textContent=money(sum())};

const dlg=$('#dlg');
const V={cart:()=>`<h2>${t('order')}</h2>${lines().map(d=>`<div class="li"><span>${d.nm[L]}<small>${money(d.pr*cart[d.id])}</small></span>${ctl(d)}</div>`).join('')}<div class="tot price"><span>${t('total')}</span><span>${money(sum())}</span></div><div class="act"><button class="add" data-a="staff">${t('show')}</button><button class="ghost" data-a="close">${t('close')}</button><button class="ghost" data-a="clear">${t('clear')}</button></div>`,
staff:()=>`<h2>Заказ гостя</h2>${lines().map(d=>`<div class="li" style="font-size:20px"><span>${d.nm[1]}${L!==1&&d.nm[L]!==d.nm[1]?`<small>${d.nm[L]}</small>`:''}</span><b>× ${cart[d.id]}</b></div>`).join('')}<div class="tot price"><span>Итого</span><span>${money(sum(),1)}</span></div><div class="act"><button class="add" data-a="cart">${t('order')}</button><button class="ghost" data-a="close">${t('close')}</button></div>`};
const open=v=>{view=v;dlg.innerHTML=V[v]();if(!dlg.open)dlg.showModal()},shut=()=>{view='';dlg.close()};
dlg.addEventListener('close',()=>{view=''});

document.addEventListener('click',e=>{if(e.target===dlg)return shut();const b=e.target.closest('[data-a]');if(!b)return;const{a,i}=b.dataset;
if(a==='inc'||a==='dec'){const host=view?dlg:b.closest('[data-c]');cart[i]=(cart[i]||0)+(a==='inc'?1:-1);if(cart[i]<1)delete cart[i];put('cart',cart);
$$(`[data-c="${i}"]`).forEach(x=>{x.innerHTML=ctl(by(i))});bar();if(view){cnt()?open(view):shut()}
(host?.querySelector(`[data-a="${a}"][data-i="${i}"]`)||host?.querySelector(`[data-i="${i}"]`))?.focus({preventScroll:true})}
else if(a==='flip'){const c=b.closest('.card'),on=c.classList.toggle('flip');c.classList.remove('tilt');c.querySelector('.f').inert=on;c.querySelector('.b').inert=!on;c.querySelector(on?'.ghost':'.flipper').focus({preventScroll:true})}
else if(a==='cart'||a==='staff')open(a);else if(a==='close')shut();else if(a==='clear'){cart={};put('cart',cart);shut();draw()}});
$('#bar').addEventListener('click',()=>open('cart'));
$('#lang').value=L;$('#lang').addEventListener('change',e=>{L=+e.target.value;put('lang',L);draw()});

/* 3D-наклон карточек за курсором */
if(!calm&&matchMedia('(hover:hover)').matches){
$('#list').addEventListener('pointermove',e=>{const c=e.target.closest('.card');if(!c||c.classList.contains('flip'))return;const r=c.getBoundingClientRect(),i=c.firstElementChild;c.classList.add('tilt');i.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*12+'deg');i.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*9+'deg')});
$('#list').addEventListener('pointerout',e=>{const c=e.target.closest('.card');if(c&&!c.contains(e.relatedTarget)){c.classList.remove('tilt');c.firstElementChild.removeAttribute('style')}})}

/* Фото и параллакс */
$('#heroImg').src=PHOTO(HERO,1800);$('#fireImg').src=PHOTO(FIRE,1800);$('#c3dAlt').src=PHOTO(ALT3D,1200);
const spy=()=>{$('#top').classList.toggle('on',scrollY>innerHeight*.6);
if(!calm){const h=Math.min(1,scrollY/innerHeight);$('.shot').style.transform=`scale(${1+h*.16}) translateY(${h*5}%)`;const r=$('#fire').getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)$('#fireImg').style.transform=`translateY(${(-r.top/innerHeight)*11}%)`}
let on='';for(const c in CATS)if($('#'+c).getBoundingClientRect().top<220)on=c;$$('#tabs a').forEach(a=>a.classList.toggle('on',a.hash==='#'+(on||'st')))};
addEventListener('scroll',spy,{passive:true});

/* Галерея зала: барабан из фотографий */
const drum=$('#drum');drum.innerHTML=HALL.map(p=>`<img src="${PHOTO(p,900,630)}" alt="" loading="lazy">`).join('');
let ang=0,vel=calm?0:-.045,hold=null,seen=false,R=0;
const size=()=>{const w=Math.min(innerWidth*.62,560);drum.style.setProperty('--w',w+'px');R=w/2/Math.tan(Math.PI/HALL.length)+14;[...drum.children].forEach((m,i)=>{m.style.transform=`rotateY(${i*360/HALL.length}deg) translateZ(${R}px)`});turn()};
const turn=()=>{drum.style.transform=`translateZ(${-R}px) rotateY(${ang}deg)`};
const ring=$('#ring');
ring.addEventListener('pointerdown',e=>{hold={x:e.clientX,a:ang};ring.setPointerCapture(e.pointerId)});
ring.addEventListener('pointermove',e=>{if(hold){const n=hold.a+(e.clientX-hold.x)*.16;vel=(n-ang)*.5;ang=n;turn()}});
for(const n of['pointerup','pointercancel'])ring.addEventListener(n,()=>{hold=null});
const spin=()=>{if(!seen)return;if(!hold&&!calm){vel+=((vel>0?.045:-.045)-vel)*.03;ang+=vel;turn()}requestAnimationFrame(spin)};
new IntersectionObserver(([e])=>{const was=seen;seen=e.isIntersecting;if(seen&&!was)spin()}).observe(ring);
addEventListener('resize',size);size();draw();
}
