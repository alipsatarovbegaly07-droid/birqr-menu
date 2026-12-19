/* Логика: языки, поиск, заказ, экран официанта */
{
const $=s=>document.querySelector(s);
D.forEach(d=>d.svg=art(d));
const get=(k,v)=>{try{return JSON.parse(localStorage.getItem('ihs-'+k))??v}catch{return v}},put=(k,v)=>{try{localStorage.setItem('ihs-'+k,JSON.stringify(v))}catch{}};
let L=get('lang',{ky:0,ru:1,en:2,tr:3,de:4}[(navigator.language||'ru').slice(0,2)]??1),cart=get('cart',{}),wish=get('wish',[]),view=null;
const t=k=>T[k][L],mon=(v,l=L)=>v.toLocaleString('ru-RU')+' '+T.som[l],U=(s,l=L)=>l<2?s:s.replace('мл','ml').replace('л','l').replace('г','g').replace(',',l===2?'.':',');
const lines=()=>D.flatMap(d=>d.v.map((v,j)=>({d,v,k:d.i+'.'+j}))).filter(x=>cart[x.k]),sum=()=>lines().reduce((a,x)=>a+x.v[1]*cart[x.k],0),cnt=()=>lines().reduce((a,x)=>a+cart[x.k],0);
const ctl=(d,j)=>{const v=d.v[j],k=d.i+'.'+j,s=v[0]?U(v[0]):'';return cart[k]?`<div class="step"><button data-a="dec" data-k="${k}" aria-label="−1">−</button><span>${d.v.length>1?s+' × ':''}${cart[k]}</span><button data-a="inc" data-k="${k}" aria-label="+1">+</button></div>`:`<button class="add" data-a="inc" data-k="${k}" aria-label="+ ${d.n[L]} ${s}">${s?`<small>${s}</small>`:''}${mon(v[1])} +</button>`};
const buy=d=>`<div class="buy" data-b="${d.i}">${d.v.map((_,j)=>ctl(d,j)).join('')}</div>`;
const tag=d=>({h:'<span class="tag">HIT</span>',n:'<span class="tag n">NEW</span>',s:`<span class="tag s">${S('Ачуу|Острый|Spicy|Acılı|Scharf')[L]}</span>`}[d.tag]||'');
const ing=d=>d.ing.map(k=>I[k][L]).join(', '),pic=d=>`<button class="pic" data-a="info" data-k="${d.i}" aria-label="${d.n[L]}">${d.svg}</button>`;
const dlg=$('#dlg'),cats=Object.keys(C),top5=[0,5,13,12,22];
const draw=()=>{document.documentElement.lang=['ky','ru','en','tr','de'][L];
for(const[a,b]of[['#demo','demo'],['#h1','h1'],['#hp','hp'],['#src','src']])$(a).textContent=t(b);$('#q').placeholder=t('q');$('#q').ariaLabel=t('q');
$('#nav').innerHTML=cats.map(c=>`<a href="#${c}">${C[c][L]}</a>`).join('');menu();bar()};
const menu=()=>{const q=$('#q').value.trim().toLowerCase(),ok=d=>!q||d.n.some(n=>n.toLowerCase().includes(q))||d.ing.some(k=>I[k][L].toLowerCase().includes(q));
let h=q?'':`<section id="hit"><h2>${C.hit[L]}</h2><div class="hits">${top5.map(i=>D[i]).map(d=>`<article class="hit">${pic(d)}<div class="in2"><h3>${d.n[L]}</h3>${buy(d)}</div></article>`).join('')}</div></section>`;
for(const c of cats.slice(1)){const l=D.filter(d=>d.cat===c&&ok(d));if(l.length)h+=`<section id="${c}"><h2>${C[c][L]}</h2><div class="list">${l.map(d=>`<article class="it">${pic(d)}<div><h3>${tag(d)}${d.n[L]}</h3>${d.ing.length?`<p>≈ ${ing(d)}</p>`:''}${buy(d)}</div></article>`).join('')}</div></section>`}
$('#menu').innerHTML=h||`<p class="none">${t('no')}</p>`;spy()};
const bar=()=>{$('#bar').hidden=!cnt();$('#bl').textContent=t('order')+' · '+cnt();$('#bt').textContent=mon(sum())};
let cur='';const spy=()=>{let on='';for(const c of cats){const e=document.getElementById(c);if(e&&(!on||e.getBoundingClientRect().top<180))on=c}
if(innerHeight+scrollY>=document.body.scrollHeight-4&&document.getElementById('ki'))on='ki';
document.querySelectorAll('nav a').forEach(a=>{const y=a.hash==='#'+on;a.classList.toggle('on',y);if(y&&cur!==on)$('#nav').scrollLeft=a.offsetLeft-$('#nav').offsetLeft-60});cur=on};
const V={info:d=>`<div class="pic">${d.svg}</div><div class="in"><h2>${d.n[L]}</h2>${d.ing.length?`<h4>${t('ing')}</h4><p>${ing(d)}</p>`:''}<p class="warn">${t('warn')}</p><h4>${t('nut')}</h4><div class="nut">${['k','p','f','c'].map(x=>`<div><b>–</b>${t(x)}</div>`).join('')}</div>${buy(d)}<div class="foot"><button class="add" data-a="close">${t('close')}</button></div></div>`,
cart:()=>`<div class="in"><h2>${t('order')}</h2>${lines().map(x=>`<div class="li"><div>${x.d.n[L]}<small>${x.v[0]?U(x.v[0])+' · ':''}${mon(x.v[1]*cart[x.k])}</small></div><div class="step"><button data-a="dec" data-k="${x.k}" aria-label="−1">−</button><span>${cart[x.k]}</span><button data-a="inc" data-k="${x.k}" aria-label="+1">+</button></div></div>`).join('')}<h4>${t('wish')}</h4><div class="chips">${W.map((w,i)=>`<button data-a="wish" data-k="${i}" aria-pressed="${wish.includes(i)}">${w[L]}</button>`).join('')}</div><div class="tot c"><span>${t('total')}</span><span>${mon(sum())}</span></div><div class="foot"><button class="main" data-a="staff">${t('show')}</button><button class="add" data-a="close">${t('close')}</button><button class="add" data-a="clear">${t('clear')}</button></div></div>`,
staff:()=>`<div class="in staff"><h2>Заказ гостя</h2>${lines().map(x=>`<div class="li"><div>${x.d.n[1]}${x.v[0]?', '+x.v[0]:''}${L!==1&&x.d.n[L]!==x.d.n[1]?`<small>${x.d.n[L]}</small>`:''}</div><b class="c">× ${cart[x.k]}</b></div>`).join('')}${wish.length?`<h4>Пожелания</h4><p style="font-size:20px;font-weight:700">${wish.map(i=>W[i][1]).join(', ')}</p>`:''}<div class="tot c"><span>Итого</span><span>${mon(sum(),1)}</span></div><div class="foot"><button class="main" data-a="cart">${t('order')}</button><button class="add" data-a="close">${t('close')}</button></div></div>`};
const open=(v,d)=>{view=[v,d];dlg.innerHTML=V[v](d);if(!dlg.open){dlg.showModal();dlg.scrollTop=0}},shut=()=>{view=null;dlg.close()};
document.addEventListener('click',e=>{if(e.target===dlg)return shut();const b=e.target.closest('[data-a]');if(!b)return;const{a,k}=b.dataset;
if(a==='inc'||a==='dec'){const inD=!!view,host=b.closest('.hit')?'.hits ':'';cart[k]=(cart[k]||0)+(a==='inc'?1:-1);if(cart[k]<1)delete cart[k];put('cart',cart);const d=D[+k.split('.')[0]];
document.querySelectorAll(`#menu [data-b="${d.i}"]`).forEach(x=>{x.innerHTML=d.v.map((_,j)=>ctl(d,j)).join('')});bar();
if(view){if(view[0]==='cart'&&!cnt())shut();else open(...view)}
const r=(inD?'#dlg ':'#menu '+host);(document.querySelector(`${r}[data-a="${a}"][data-k="${k}"]`)||document.querySelector(`${r}[data-k="${k}"]`))?.focus({preventScroll:true})}
else if(a==='info')open('info',D[+k]);else if(a==='cart'||a==='staff')open(a);else if(a==='close')shut();
else if(a==='wish'){const n=+k;wish=wish.includes(n)?wish.filter(x=>x!==n):[...wish,n];put('wish',wish);open('cart')}
else if(a==='clear'){cart={};wish=[];put('cart',cart);put('wish',wish);shut();menu();bar()}});
dlg.addEventListener('close',()=>{view=null});$('#open').addEventListener('click',()=>open('cart'));
$('#lang').value=L;$('#lang').addEventListener('change',e=>{L=+e.target.value;put('lang',L);draw()});
$('#q').addEventListener('input',menu);addEventListener('scroll',spy,{passive:true});
$('#nav').addEventListener('click',e=>{const a=e.target.closest('a');if(a&&$('#q').value){$('#q').value='';menu()}});
$('#hs').innerHTML=`<svg viewBox="0 0 200 150" aria-hidden="true">${steak('khan').replaceAll('#2a211b','#0b0908')}</svg>`;
draw();
}
