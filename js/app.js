/* Меню, языки, поиск, заказ */
{
const $=s=>document.querySelector(s),S=s=>s.split('|'),reg=k=>S(I[k]);
const D=ROWS.map((r,i)=>({i,cat:r[0],tag:r[1],v:r[2],img:r[3],spec:r[4],ing:r[5],n:S(r[6]),note:r[7]}));
const C={bu:'Бургерлер|Бургеры|Burgers|Burgerler|Burger',st:'Стейктер|Стейки|Steaks|Biftekler|Steaks',ma:'Негизги тамактар|Основные блюда|Mains|Ana yemekler|Hauptgerichte',so:'Шорполор|Супы|Soups|Çorbalar|Suppen',sa:'Салаттар|Салаты|Salads|Salatalar|Salate',pa:'Паста|Паста|Pasta|Makarna|Pasta',se:'Эт сеттери|Мясные сеты|Meat sets|Et setleri|Fleisch-Sets',sh:'Шаурма|Шаурма|Shawarma|Şavurma|Schawarma',ga:'Гарнирлер|Гарниры|Sides|Garnitürler|Beilagen',ba:'Нан|Выпечка|Bread|Ekmek|Brot',sc:'Соустар|Соусы|Sauces|Soslar|Soßen',co:'Кофе|Кофе|Coffee|Kahve|Kaffee',le:'Лимонаддар|Лимонады|Lemonades|Limonatalar|Limonaden',te:'Чай|Чай|Tea|Çay|Tee',ad:'Чайга кошумча|Добавки к чаю|Tea extras|Çay ilaveleri|Tee-Extras',dr:'Суусундуктар|Напитки|Drinks|İçecekler|Getränke'};
const T={q:'Издөө|Поиск|Search|Ara|Suche',concept:'концепт|концепт|concept|konsept|Konzept',order:'Заказым|Мой заказ|My order|Siparişim|Meine Bestellung',total:'Жалпы|Итого|Total|Toplam|Gesamt',show:'Официантка көрсөтүү|Показать официанту|Show to waiter|Garsona göster|Dem Kellner zeigen',ap:'Курамы болжолдуу, кафе тактайт|Состав примерный, уточняйте у кафе|Typical ingredients, please check with the cafe|İçerik tahminidir, kafeye danışın|Übliche Zutaten, bitte im Café nachfragen',none:'Табылган жок|Не найдено|Nothing found|Bulunamadı|Nichts gefunden',som:'сом|сом|som|som|Som',from:'|от |from |en az |ab ',close:'Жабуу|Закрыть|Close|Kapat|Schließen',
foot:'Концепт, кафенин расмий сайты эмес. Сүрөттөр мисал катары: Unsplash. Баалар кафенин Instagram баракчасынан.|Концепт, не официальный сайт кафе. Фото для примера: Unsplash. Цены из Instagram кафе.|Concept, not the cafe’s official site. Sample photos: Unsplash. Prices from the cafe’s Instagram.|Konsept, kafenin resmî sitesi değildir. Örnek fotoğraflar: Unsplash. Fiyatlar kafenin Instagram hesabından.|Konzept, nicht die offizielle Website. Beispielfotos: Unsplash. Preise aus dem Instagram des Cafés.'};
for(const o of[C,T])for(const k in o)o[k]=S(o[k]);
const get=(k,v)=>{try{return JSON.parse(localStorage.getItem('ie3-'+k))??v}catch{return v}},put=(k,v)=>{try{localStorage.setItem('ie3-'+k,JSON.stringify(v))}catch{}};
let L=get('lang',{ky:0,ru:1,en:2,tr:3,de:4}[(navigator.language||'ru').slice(0,2)]??1),cart=get('cart',{}),view=null;
for(const k in cart)if(!D[+k.split('.')[0]]?.v[+k.split('.')[1]])delete cart[k];
const t=k=>T[k][L],mon=(v,l=L)=>v.toLocaleString('ru-RU')+' '+T.som[l],photo=(p,w)=>`https://images.unsplash.com/photo-${p}?auto=format&fit=crop&w=${w}&h=${w}&q=70`;
const siz=(s,l=L)=>s[0]==='@'?reg(s.slice(1))[l]:l===1?s:l===0?s.replace('чел.','киши'):s.replace('чел.',['','','people','kişi','Pers.'][l]).replace('мл','ml').replace('кг','kg').replace('л','l').replace('г','g').replace(',',l===2?'.':',');
const lines=()=>D.flatMap(d=>d.v.map((v,j)=>({d,v,k:d.i+'.'+j}))).filter(x=>cart[x.k]),cnt=()=>lines().reduce((a,x)=>a+cart[x.k],0),sum=()=>lines().reduce((a,x)=>a+x.v[1]*cart[x.k],0);
const ctl=(d,j)=>{const v=d.v[j],k=d.i+'.'+j,s=v[0]?siz(v[0]):'';return cart[k]?`<div class="st"><button data-a="dec" data-k="${k}" aria-label="−1">−</button><span>${d.v.length>1?s+' × ':''}${cart[k]}</span><button data-a="inc" data-k="${k}" aria-label="+1">+</button></div>`:`<button class="v" data-a="inc" data-k="${k}" aria-label="+ ${d.n[L]} ${s}">${s?`<small>${s}</small>`:''}${mon(v[1])}</button>`};
const vs=d=>`<div class="vs" data-v="${d.i}">${d.v.map((_,j)=>ctl(d,j)).join('')}</div>`,qty=d=>d.v.reduce((a,_,j)=>a+(cart[d.i+'.'+j]||0),0);
const plus=d=>`<button class="pl${qty(d)?' q':''}" data-p="${d.i}" data-a="${d.v.length>1?'open':'inc'}" data-k="${d.v.length>1?d.i:d.i+'.0'}" aria-label="+ ${d.n[L]}">${qty(d)||'+'}</button>`;
const tag=d=>({h:'<span class="t">HIT</span>',n:'<span class="t n">NEW</span>',s:`<span class="t s">${reg('hp')[L].split(' ')[0]}</span>`}[d.tag]||'');
const price=d=>(d.v.length>1&&d.v[0][1]!==d.v[1][1]?t('from'):'')+mon(d.v[0][1]);
const card=d=>`<article class="c"><button data-a="open" data-k="${d.i}"><span class="ph"><img src="${photo(d.img,420)}" alt="" loading="lazy"></span><h3>${d.n[L]}</h3><span class="p">${price(d)}</span></button>${tag(d)}${plus(d)}</article>`;
const row=d=>`<div class="row"><span>${d.n[L]}</span>${vs(d)}</div>`;

const menu=()=>{const q=$('#q').value.trim().toLowerCase(),ok=d=>!q||d.n.some(n=>n.toLowerCase().includes(q))||d.ing.some(k=>reg(k)[L].toLowerCase().includes(q));let h='';
for(const c in C){const l=D.filter(d=>d.cat===c&&ok(d));if(l.length)h+=`<section id="${c}"><h2>${C[c][L]}</h2>${l[0].img?`<div class="g">${l.map(card).join('')}</div>`:`<div class="rows">${l.map(row).join('')}</div>`}</section>`}
$('#menu').innerHTML=h||`<p class="none">${t('none')}</p>`;$('#hero').hidden=!!q;spy()};
const draw=()=>{document.documentElement.lang=['ky','ru','en','tr','de'][L];$('#q').placeholder=t('q');$('#q').ariaLabel=t('q');$('#concept').textContent=t('concept');$('#foot').textContent=t('foot');
$('#nav').innerHTML=Object.keys(C).map(c=>`<a href="#${c}">${C[c][L]}</a>`).join('');$('#heroN').textContent=D[0].n[L];$('#heroP').textContent=mon(D[0].v[0][1]);menu();bar()};
const bar=()=>{$('#bar').hidden=!cnt();$('#bl').textContent=t('order')+' · '+cnt();$('#bs').textContent=mon(sum())};

const dlg=$('#dlg'),X=()=>`<button class="x" data-a="close" aria-label="${t('close')}">×</button>`;
const V={
open:d=>`${X()}${d.spec&&window.Burger3D!==false?`<div class="stage" id="stage"><img class="big" src="${photo(d.img,900)}" alt="" style="height:100%;opacity:.35"></div>`:`<img class="big" src="${photo(d.img,900)}" alt="">`}<div class="bd"><h3>${d.n[L]}</h3>${d.ing.length?`<p>${d.ing.map(k=>reg(k)[L]).join(', ')}</p>`:''}${d.note?`<p>${d.note}</p>`:''}${d.cat!=='se'&&(d.spec||d.ing.length)?`<p class="ap">${t('ap')}</p>`:''}${vs(d)}</div>`,
cart:()=>`${X()}<div class="bd"><h3>${t('order')}</h3>${lines().map(x=>`<div class="li"><span>${x.d.n[L]}<small>${x.v[0]?siz(x.v[0])+' · ':''}${mon(x.v[1]*cart[x.k])}</small></span><div class="st"><button data-a="dec" data-k="${x.k}" aria-label="−1">−</button><span>${cart[x.k]}</span><button data-a="inc" data-k="${x.k}" aria-label="+1">+</button></div></div>`).join('')}<div class="tot"><span>${t('total')}</span><span>${mon(sum())}</span></div><button class="go" data-a="staff">${t('show')}</button></div>`,
staff:()=>`${X()}<div class="bd staff"><h3>Заказ гостя</h3>${lines().map(x=>`<div class="li"><span>${x.d.n[1]}${x.v[0]?', '+siz(x.v[0],1):''}${L!==1&&x.d.n[L]!==x.d.n[1]?`<small>${x.d.n[L]}</small>`:''}</span><b>× ${cart[x.k]}</b></div>`).join('')}<div class="tot"><span>Итого</span><span>${mon(sum(),1)}</span></div></div>`};
const open=(v,d)=>{const first=!dlg.open;window.Burger3D?.park?.();view=[v,d];dlg.className=v==='open'&&d.spec&&window.Burger3D!==false?'b3':'';dlg.innerHTML=V[v](d);dlg.scrollTop=0;document.body.classList.add('lock');
if(first){dlg.showModal();try{history.pushState({s:1},'')}catch{}}
if(v==='open'&&d.spec)window.Burger3D?.show?.($('#stage'),d.spec,L)};
const shut=()=>{if(!dlg.open)return;window.Burger3D?.park?.();view=null;dlg.close();dlg.innerHTML='';document.body.classList.remove('lock');window.Burger3D?.hero?.()};
const back=()=>{if(history.state?.s)history.back();else shut()};
addEventListener('popstate',shut);dlg.addEventListener('cancel',e=>{e.preventDefault();back()});

document.addEventListener('click',e=>{if(e.target===dlg)return back();const b=e.target.closest('[data-a]');if(!b)return;const{a,k}=b.dataset;
if(a==='inc'||a==='dec'){cart[k]=(cart[k]||0)+(a==='inc'?1:-1);if(cart[k]<1)delete cart[k];put('cart',cart);const d=D[+k.split('.')[0]];
document.querySelectorAll(`[data-v="${d.i}"]`).forEach(x=>{x.innerHTML=d.v.map((_,j)=>ctl(d,j)).join('')});document.querySelectorAll(`[data-p="${d.i}"]`).forEach(x=>{x.outerHTML=plus(d)});bar();
if(view?.[0]==='cart'){if(cnt()){dlg.innerHTML=V.cart()}else back()}}
else if(a==='open')open('open',D[+k]);else if(a==='staff')open('staff');else if(a==='close')back()});
$('#bar').addEventListener('click',()=>open('cart'));$('#hero').addEventListener('click',()=>open('open',D[0]));
$('#lang').value=L;$('#lang').addEventListener('change',e=>{L=+e.target.value;put('lang',L);draw()});$('#q').addEventListener('input',()=>{menu();scrollTo(0,0)});
$('#nav').addEventListener('click',()=>{if($('#q').value){$('#q').value='';menu()}});
let cur='';const spy=()=>{let on='';for(const c in C){const e=document.getElementById(c);if(e&&(!on||e.getBoundingClientRect().top<150))on=c}document.querySelectorAll('#nav a').forEach(a=>{const y=a.hash==='#'+on;a.classList.toggle('on',y);if(y&&cur!==on)$('#nav').scrollLeft=a.offsetLeft-$('#nav').offsetLeft-40});cur=on};
addEventListener('scroll',spy,{passive:true});
$('#heroImg').src=photo(D[0].img,700);window.HERO_SPEC=D[0].spec;draw();
}
