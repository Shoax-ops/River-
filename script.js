/* ===== DATA ===== */
// Replace "img" with your own image URLs to use real photos in the slideshow.
const SLIDES=[
 {t:'Members Edit',h:'Up to 50% off',p:'Selected tees and hoodies',bg:'linear-gradient(120deg,#000,#2b2112 60%,#6b5426)'},
 {t:'Exclusive deal',h:'Bowling Shirts',p:'Buy two, save R300',bg:'linear-gradient(120deg,#0a0a0a,#1a2230 60%,#3b4a63)'},
 {t:'Limited offer',h:'Tracksuit Sets',p:'30% off this week only',bg:'linear-gradient(120deg,#000,#2a1515 60%,#6e2d2d)'},
 {t:'New season',h:'Free Delivery',p:'On orders over R1500',bg:'linear-gradient(120deg,#000,#16241b 60%,#35603f)'},
 {t:'Last chance',h:'Jackets from R899',p:'While stocks last',bg:'linear-gradient(120deg,#000,#222 60%,#5c5c5c)'}
];
const CATS={tees:'T-Shirts',shorts:'Shorts',bowl:'Bowling Shirts',bowls:'Bowling Shorts',pants:'Pants',hood:'Hoodies & Sweaters',jack:'Jackets',track:'Tracksuits'};
const BASE={tees:[349,'T-Shirt'],shorts:[449,'Short'],bowl:[549,'Bowling Shirt'],bowls:[499,'Bowling Short'],pants:[699,'Pant'],hood:[799,'Hoodie'],jack:[1199,'Jacket'],track:[1399,'Tracksuit']};
const NAMES=['Vintage 2.0','Cabana','Scorpion','Heritage','Midnight','Gold Rush','Savanna','Monaco','Soweto','Onyx','Marble','Royale','Cape Town','Skyline','Ivory','Noir','Sahara','Prestige','Legacy','Ember','Atlas','Velvet','Zenith','Jozi'];
const COLS={Black:'#111',White:'#f6f6f6',Grey:'#9a9a9a',Navy:'#1c2a4a',Olive:'#5b6236',Sand:'#d3c3a1'};
const SIZES=['XS','S','M','XL'],CN=Object.keys(COLS);
const P=[];let seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
Object.keys(CATS).forEach(c=>{for(let i=0;i<12;i++){const col=CN[Math.floor(rnd()*6)],b=BASE[c];
 const price=Math.round((b[0]+Math.floor(rnd()*5)*50)/10)*10-1,sale=rnd()<.2;
 P.push({id:c+i,cat:c,name:NAMES[(i*3+c.length)%NAMES.length]+' '+b[1],col,price,old:sale?price+150:0,out:rnd()<.15,sizes:SIZES.filter(()=>rnd()>.25).concat('M').filter((v,k,a)=>a.indexOf(v)==k),d:i})}});
const prod=id=>P.find(p=>p.id==id);
const R=n=>'R '+n.toLocaleString('en-ZA');
const shirt=c=>`<svg viewBox="0 0 200 200"><path d="M70 30l-45 25 18 38 20-9v88h82V84l20 9 18-38-45-25q-10 14-30 14T70 30z" fill="${COLS[c]}" stroke="#0002"/><text x="100" y="110" text-anchor="middle" font-size="15" letter-spacing="3" fill="${c=='White'||c=='Sand'?'#111':'#d9bf8a'}" font-family="Georgia,serif">BOGUS</text></svg>`;

/* ===== STATE ===== */
const S={cat:'tees',lay:'g3',sort:'Featured',stock:false,size:'',col:'',page:1};
let bag=[];try{bag=JSON.parse(localStorage.getItem('bogus')||'[]')}catch(e){}
const $=id=>document.getElementById(id);
const main=$('main');let timer,si=0;

/* ===== NAV + FADE ===== */
function go(v,cat){
  closeMega();clearInterval(timer);
  main.classList.add('out');
  setTimeout(()=>{
    document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v==(v=='shop'?'clothing':v)));
    if(cat){S.cat=cat;S.page=1;S.stock=false;S.size='';S.col=''}
    ({home,shop,new:()=>soon('New In'),checkout,paid:done})[v]();
    crumb(v=='shop'?CATS[S.cat]:{new:'New In',checkout:'Checkout',paid:'Order complete'}[v]||'');
    window.scrollTo({top:0});main.classList.remove('out');
  },350);
}
function soon(t){main.innerHTML=`<section class="soon in"><h2>${t}</h2><p>Coming soon</p></section>`}
document.querySelectorAll('#nav button').forEach(b=>{
  if(b.dataset.v=='clothing'){b.onmouseenter=b.onclick=()=>$('mega').classList.add('open')}
  else b.onclick=()=>go(b.dataset.v)});
$('mega').onmouseleave=closeMega;
function closeMega(){$('mega').classList.remove('open')}
$('mega').innerHTML=`<a class="feat" onclick="go('shop','tees')"><div class="sq">${shirt('Black')}</div>Vintage 2.0</a>
 <a class="feat" onclick="go('shop','tees')"><div class="sq">${shirt('Navy')}</div>Cabana T-Shirt</a>
 <ul>${Object.entries(CATS).map(([k,v])=>`<li><button onclick="go('shop','${k}')">${v}</button></li>`).join('')}</ul>`;

/* ===== HOME ===== */
function home(){
  main.innerHTML=`<div class="show in" id="show">${SLIDES.map((s,i)=>`<div class="slide${i?'':' on'}" style="background-image:${s.img?`url(${s.img})`:s.bg}"><small>${s.t}</small><h2>${s.h}</h2><p>${s.p}</p><a class="btn" onclick="go('shop','tees')">Shop now</a></div>`).join('')}
  <button class="arr l" onclick="slide(-1)">&#8249;</button><button class="arr r" onclick="slide(1)">&#8250;</button>
  <div class="dots">${SLIDES.map((_,i)=>`<i class="${i?'':'on'}" onclick="slide(0,${i})"></i>`).join('')}</div></div>
  <section><h3 class="sec rv">The Exclusive Edit</h3><div class="tiles">${['track','jack','hood','bowl'].map(c=>`<div class="tile rv" onclick="go('shop','${c}')"><div class="sq">${shirt(c=='jack'?'Olive':c=='hood'?'Grey':c=='track'?'Navy':'Sand')}</div><span>${CATS[c]}</span></div>`).join('')}</div></section>
  <div style="background:#fff;color:#000"><h3 class="sec rv">Exclusive Pieces</h3><div class="grid g4 rv">${P.filter(p=>!p.out).sort((a,b)=>(b.old>0)-(a.old>0)).slice(0,8).map(card).join('')}</div><div style="height:70px"></div></div>`;
  si=0;timer=setInterval(()=>slide(1),2000);
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll('.rv').forEach(el=>io.observe(el));
}
function slide(d,to){
  const s=document.querySelectorAll('.slide'),dt=document.querySelectorAll('.dots i');if(!s.length)return;
  s[si].classList.remove('on');dt[si].classList.remove('on');
  si=to!=null?to:(si+d+s.length)%s.length;
  s[si].classList.add('on');dt[si].classList.add('on');
  if(d==0){clearInterval(timer);timer=setInterval(()=>slide(1),2000)}
}

/* ===== SHOP ===== */
const SORTS=['Featured','Most relevant','Best selling','Alphabetically, A-Z','Alphabetically, Z-A','Price, low to high','Price, high to low','Date, old to new','Date, new to old'];
function list(){
  let a=P.filter(p=>p.cat==S.cat&&(!S.stock||!p.out)&&(!S.size||p.sizes.includes(S.size))&&(!S.col||p.col==S.col));
  const f={'Alphabetically, A-Z':(x,y)=>x.name.localeCompare(y.name),'Alphabetically, Z-A':(x,y)=>y.name.localeCompare(x.name),'Price, low to high':(x,y)=>x.price-y.price,'Price, high to low':(x,y)=>y.price-x.price,'Date, old to new':(x,y)=>x.d-y.d,'Date, new to old':(x,y)=>y.d-x.d,'Best selling':(x,y)=>(x.out-y.out)}[S.sort];
  return f?a.sort(f):a;
}
function card(p){return `<div class="card"><div class="sq">${p.out?'<span class="tag">Sold out</span>':''}${shirt(p.col)}</div>
 <div class="info"><div><div class="nm">${p.name}</div><div class="price">${p.old?`<s>${R(p.old)}</s>`:''}${R(p.price)}</div></div>
 <div class="buy"><select class="sz" id="sz-${p.id}" ${p.out?'disabled':''}>${p.sizes.map(s=>`<option ${s==S.size?'selected':''}>${s}</option>`).join('')}</select>
 <button class="add" ${p.out?'disabled':''} onclick="add('${p.id}')">${p.out?'Sold out':'Add to bag'}</button></div></div></div>`}
function shop(){
  const a=list(),pp=S.lay=='g6'?18:12,pages=Math.max(1,Math.ceil(a.length/pp));S.page=Math.min(S.page,pages);
  const v=a.slice((S.page-1)*pp,S.page*pp);
  main.innerHTML=`<div class="shop in"><div class="pagehead">${CATS[S.cat]}</div>
  <div class="tools"><div class="lay"><button class="${S.lay=='g3'?'on':''}" title="Large grid" onclick="setL('g3')">&#9638;</button><button class="${S.lay=='g6'?'on':''}" title="Small grid" onclick="setL('g6')">&#9641;</button><button class="${S.lay=='list'?'on':''}" title="List" onclick="setL('list')">&#9776;</button></div>
   <div class="cnt">${a.length} PRODUCTS</div><button class="sb" onclick="$('sm').classList.toggle('open')">Sort by &#9662;</button><div class="sb" style="padding:0 30px">Filter</div>
   <div class="sortm" id="sm">${SORTS.map(s=>`<button class="${s==S.sort?'on':''}" onclick="S.sort='${s}';rer()">${s}</button>`).join('')}</div></div>
  <div class="filters"><button class="${S.stock?'on':''}" onclick="S.stock=!S.stock;rer()">In stock</button>
   <select onchange="S.size=this.value;rer()"><option value="">Size</option>${SIZES.map(s=>`<option ${S.size==s?'selected':''}>${s}</option>`).join('')}</select>
   <select onchange="S.col=this.value;rer()"><option value="">Colour</option>${CN.map(s=>`<option ${S.col==s?'selected':''}>${s}</option>`).join('')}</select></div>
  ${v.length?`<div class="grid ${S.lay}">${v.map(card).join('')}</div>`:'<div class="empty">No products match these filters.</div>'}
  ${pages>1?`<div class="pager">${Array.from({length:pages},(_,i)=>`<button class="${i+1==S.page?'on':''}" onclick="S.page=${i+1};rer()">${i+1}</button>`).join('')}${S.page<pages?`<button onclick="S.page++;rer()">&#8250;</button>`:''}</div>`:''}</div>`;
}
function rer(){main.classList.add('out');setTimeout(()=>{S.page=S.page||1;shop();main.classList.remove('out')},250)}
function setL(l){S.lay=l;S.page=1;rer()}

/* ===== CART ===== */
function save(){try{localStorage.setItem('bogus',JSON.stringify(bag))}catch(e){}$('cc').textContent=bag.reduce((n,i)=>n+i.q,0);draw()}
function add(id){const p=prod(id),sz=$('sz-'+id).value,it=bag.find(i=>i.id==id&&i.sz==sz);
  it?it.q++:bag.push({id,sz,q:1});save();toast(p.name+' ('+sz+') added');}
function chg(k,d){bag[k].q+=d;if(bag[k].q<1)bag.splice(k,1);save()}
function rem(k){bag.splice(k,1);save()}
function draw(){
  $('items').innerHTML=bag.length?bag.map((i,k)=>{const p=prod(i.id);return `<div class="ci"><div class="sq">${shirt(p.col)}</div><div><div class="nm">${p.name}</div><small>${p.col} / ${i.sz}</small><div class="qty"><button onclick="chg(${k},-1)">&minus;</button><span>${i.q}</span><button onclick="chg(${k},1)">+</button></div></div><div style="text-align:right"><div class="price" style="color:var(--gold2);margin-bottom:12px">${R(p.price*i.q)}</div><button class="rm" onclick="rem(${k})">Remove</button></div></div>`}).join(''):'<p class="empty" style="color:#777">Your bag is empty.</p>';
  const t=bag.reduce((n,i)=>n+prod(i.id).price*i.q,0);
  $('cf').innerHTML=bag.length?`<div class="tot"><span>Total</span><span>${R(t)}</span></div><a class="btn" onclick="cart(0);go('checkout')">Checkout</a>`:'';
}
function cart(o){$('drawer').classList.toggle('open',!!o);$('ov').classList.toggle('open',!!o)}
let tt;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800)}
document.addEventListener('click',e=>{if(!e.target.closest('.tools'))$('sm')&&$('sm').classList.remove('open')});

/* ===== BREADCRUMB ===== */
function crumb(p){$('crumb').innerHTML=p?`<a onclick="go('home')">Home</a> / <span>${p}</span>`:''}

/* ===== CHECKOUT + PAYMENT (PayFast) ===== */
// Sandbox test details are below. For live payments: create a PayFast merchant account, then set sandbox:false and use your own merchant_id / merchant_key.
const CFG={sandbox:true,merchant_id:'10000100',merchant_key:'46f0cd694581a',email:'hello@bogus.co.za'};
const total=()=>bag.reduce((n,i)=>n+prod(i.id).price*i.q,0);
function checkout(){
  if(!bag.length){main.innerHTML=`<section class="soon in"><h2>Your bag is empty</h2><p><a onclick="go('home')" style="cursor:pointer;border-bottom:1px solid var(--gold)">Continue shopping</a></p></section>`;return}
  main.innerHTML=`<div class="co in"><form id="cof" onsubmit="pay(event)"><h2>Delivery details</h2>
   <input name="name" placeholder="Full name" required><input name="email" type="email" placeholder="E-mail" required><input name="phone" type="tel" placeholder="Cell number" required>
   <input name="addr" placeholder="Street address" required><div class="two"><input name="city" placeholder="City" required><input name="zip" placeholder="Postal code" required></div>
   <button class="btn" type="submit">Pay ${R(total())}</button>
   <p class="note">You will be taken to PayFast to pay securely by card, instant EFT or other methods. Delivery takes 5 to 10 business days.</p></form>
   <div class="sum"><h2>Order summary</h2>${bag.map(i=>{const p=prod(i.id);return `<div class="ci"><div class="sq">${shirt(p.col)}</div><div><div class="nm">${p.name}</div><small>${p.col} / ${i.sz} / Qty ${i.q}</small></div><div class="price" style="color:var(--gold2)">${R(p.price*i.q)}</div></div>`}).join('')}
   <div class="tot" style="margin:22px 0 0"><span>Total</span><span>${R(total())}</span></div></div></div>`;
}
function pay(e){
  e.preventDefault();const f=new FormData(e.target),nm=f.get('name').trim().split(' '),id='BOGUS-'+Date.now(),base=location.origin+location.pathname;
  try{localStorage.setItem('bogus_order',JSON.stringify({id,total:total(),name:f.get('name'),email:f.get('email'),phone:f.get('phone'),addr:f.get('addr')+', '+f.get('city')+', '+f.get('zip'),items:bag}))}catch(x){}
  const d={merchant_id:CFG.merchant_id,merchant_key:CFG.merchant_key,return_url:base+'?paid=1',cancel_url:base+'?cancelled=1',name_first:nm[0],name_last:nm.slice(1).join(' ')||'-',email_address:f.get('email'),cell_number:f.get('phone').replace(/\D/g,''),m_payment_id:id,amount:total().toFixed(2),item_name:'Bogus order '+id};
  const fm=document.createElement('form');fm.method='POST';fm.action=CFG.sandbox?'https://sandbox.payfast.co.za/eng/process':'https://www.payfast.co.za/eng/process';
  Object.entries(d).forEach(([k,v])=>{const i=document.createElement('input');i.type='hidden';i.name=k;i.value=v;fm.appendChild(i)});
  document.body.appendChild(fm);fm.submit();
}
function done(){
  let o={};try{o=JSON.parse(localStorage.getItem('bogus_order')||'{}')}catch(x){}
  bag=[];save();try{localStorage.removeItem('bogus_order')}catch(x){}
  main.innerHTML=`<section class="soon in"><h2>Thank you</h2><p>Order ${o.id||''} received</p><p style="color:#bbb;letter-spacing:.1em;text-transform:none;margin-top:22px">A confirmation will be sent to ${o.email||'your e-mail'}.</p><a class="btn" style="margin-top:34px" onclick="go('home')">Keep shopping</a></section>`;
}

/* ===== FOOTER: policies, contact, e-mail ===== */
const POL={
 refund:['Refund Policy','Items can be returned within 14 days of delivery if unworn, unwashed and with tags attached.','Refunds go back to the original payment method within 7 to 10 business days of us receiving the return.','Sale items are exchange-only.'],
 ship:['Shipping Policy','Orders are delivered in 5 to 10 business days across South Africa.','Free delivery on orders over R1500. Otherwise a flat fee is shown at checkout.','You will receive a tracking number by e-mail once your order ships.'],
 terms:['Terms of Service','By using this website you agree to these terms. Prices are in South African Rand and may change without notice.','We may cancel orders affected by pricing or stock errors and will refund you in full.','All content on this site belongs to Bogus.'],
 priv:['Privacy Policy','We collect only the details needed to process your order, such as name, address, e-mail and phone number.','We never sell your information. Payments are handled securely by our payment provider and we do not store card details.','Contact us to see or delete your data.'],
 track:['Track my Order','Use the tracking number in your shipping e-mail, or contact us with your order number and we will update you.'],
 return:['Log a Return','E-mail hello@bogus.co.za with your order number and the items you want to return. We will send you a return label.'],
 faq:['FAQ\'s','How long is delivery? 5 to 10 business days.','What sizes do you offer? XS, S, M and XL.','How do I pay? Securely by card or instant EFT at checkout.'],
 contact:['Contact us','Email: hello@bogus.co.za','Phone: +27 11 000 0000','WhatsApp: +27 82 000 0000','Address: 12 Example Street, Sandton, Johannesburg','Mon to Fri 9:00 to 17:00, Sat 9:00 to 13:00'],
 careers:['Careers','We have no open roles right now. Send your CV to hello@bogus.co.za.'],
 blog:['Blog','Stories, drops and style notes are coming soon.']};
function policy(k){const [t,...ps]=POL[k];$('mbody').innerHTML=`<h2>${t}</h2>${ps.map(p=>`<p>${p}</p>`).join('')}`;$('modal').classList.add('open')}
function sendMail(){const v=$('em').value.trim();if(!v){toast('Enter your e-mail first');return}
  location.href='mailto:'+CFG.email+'?subject='+encodeURIComponent('Join the Bogus family')+'&body='+encodeURIComponent('Please add me to the list: '+v)}

/* ===== INIT ===== */
const q=new URLSearchParams(location.search);
save();
if(q.get('paid')){history.replaceState(null,'',location.pathname);done();crumb('Order complete')}
else if(q.get('cancelled')){history.replaceState(null,'',location.pathname);checkout();crumb('Checkout')}
else home();
