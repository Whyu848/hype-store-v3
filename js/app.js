let products=load('products',SEED.products),posts=load('posts',SEED.posts),cart=load('cart',[]),sel,size='M',angle=0,view='home';
const VIEWS=['new','home','men','women','store','more'],cap=s=>s[0].toUpperCase()+s.slice(1);
const links=VIEWS.map(v=>`<a href="#${v}">${cap(v)}</a>`).join('');
$('#nav').insertAdjacentHTML('beforeend',links);$('#foot').innerHTML=links+'<a href="admin.html">Admin</a>';
const sizes=()=>`<div class="row" role="group" aria-label="Size">${['S','M','L','XL','XXL'].map(s=>`<button data-size="${s}" class="${s==size?'on':''}" aria-pressed="${s==size}">${s}</button>`).join('')}</div>`;
function hero(){
 const p=products.find(x=>x.id==sel)||products[0];
 if(!p){$('#stage').innerHTML='No tees yet. Add one in Admin.';$('#buy').innerHTML='';return}
 sel=p.id;
 $('#stage').innerHTML=`<div id="angles">${[0,1,2,3].map(a=>`<button data-angle="${a}" aria-label="Angle ${a+1}" class="${a==angle?'on':''}">${shirt(p,a)}</button>`).join('')}</div><div class="swap">${shirt(p,angle)}</div>`;
 $('#buy').innerHTML=`<div class="swap"><h2>${esc(p.name)}</h2><p class="price">${rp(p.price)}</p><p>${esc(p.desc)}</p></div>${sizes()}<button class="btn" data-add="${esc(p.id)}">+ Add to cart</button><div class="row">${products.slice(0,4).map(x=>`<button class="thumb" data-pick="${esc(x.id)}" aria-label="Show ${esc(x.name)}">${shirt(x)}</button>`).join('')}</div><a href="#store">View more</a>`;
}
function catalog(){
 const f=view=='men'||view=='women'?view:'';
 $('#catTitle').textContent=f=='men'?'Men’s boxy and structured fits':f=='women'?'Women’s cropped and relaxed fits':'The collection';
 $('#filters').innerHTML=`<div class="row">${[['store','All'],['men','Boxy'],['women','Relaxed']].map(([v,l])=>`<a class="btn" href="#${v}">${l}</a>`).join('')}</div>`;
 $('#list').innerHTML=products.filter(p=>!f||p.fit==f).map((p,i)=>`<article style="--i:${i}">${shirt(p)}<h3>${esc(p.name)}</h3><p class="price">${rp(p.price)}</p><button data-quick="${esc(p.id)}">Choose size</button></article>`).join('')||'<p>No tees in this fit yet. Choose All to see the rest.</p>';
}
function route(){
 const h=location.hash.slice(1);view=VIEWS.includes(h)?h:'home';document.body.dataset.view=view;
 document.querySelectorAll('section').forEach(s=>{s.hidden=!s.dataset.v.split(' ').includes(view);s.classList.remove('enter');if(!s.hidden){void s.offsetWidth;s.classList.add('enter')}});
 const a=$(`#nav a[href="#${view}"]`);document.querySelectorAll('#nav a').forEach(x=>x.removeAttribute('aria-current'));a.setAttribute('aria-current','page');
 Object.assign($('#pill').style,{width:a.offsetWidth+'px',transform:`translateX(${a.offsetLeft}px)`});
 if(view=='new')sel=products[0]?.id;hero();catalog();home();scrollTo({top:0});
}
const TINTS=['#e9d8c8','#c9d1de','#ffd2bf','#d9d8bd'];
function home(){
 const arch=(p,i)=>`<div class="arch" style="background:${TINTS[i%4]}">${shirt(p,i%2?0:3-3)}</div>`;
 $('#collage').innerHTML=products.slice(0,4).map((p,i)=>`<div class="tile" style="background:${TINTS[(i+1)%4]}">${shirt(p)}</div>`).join('')||'<p>Add tees in Admin to fill this space.</p>';
 $('#look').innerHTML=products.map((p,i)=>`<figure class="look">${arch(p,i)}<figcaption><b>${esc(p.name)}</b><br><span class="price">${rp(p.price)}</span> <button data-quick="${esc(p.id)}">Choose size</button></figcaption></figure>`).join('')||'<p>No tees yet.</p>';
}
let tick;addEventListener('scroll',()=>{if(view!='home'||tick||matchMedia('(prefers-reduced-motion:reduce)').matches)return;tick=requestAnimationFrame(()=>{tick=0;document.querySelectorAll('.tile').forEach((t,i)=>t.style.setProperty('--y',scrollY*[-.05,.06,-.02,.08][i]+'px'))})},{passive:true});
function drawCart(){
 const rows=cart.map((c,i)=>({c,i,p:products.find(p=>p.id==c.id)})).filter(r=>r.p);
 $('#count').textContent=rows.reduce((n,r)=>n+r.c.qty,0);
 $('#cart').innerHTML=`<button data-close>Close</button><h2>Your cart</h2>${rows.map(({c,i,p})=>`<p>${esc(p.name)} (${esc(c.size)})<br>${c.qty} × ${rp(p.price)} <button data-qty="${i}" data-d="-1" aria-label="Remove one">−</button> <button data-qty="${i}" data-d="1" aria-label="Add one">+</button></p>`).join('')||'<p>Your cart is empty. Pick a tee to start.</p>'}<p><b>Total ${rp(rows.reduce((n,r)=>n+r.p.price*r.c.qty,0))}</b></p><small>Demo store. Checkout and payment are not included.</small>`;
}
const openCart=o=>{$('#cart').classList.toggle('open',o);$('#cart').inert=!o};
function quick(id){const p=products.find(x=>x.id==id);$('#quick').innerHTML=`${shirt(p)}<h2>${esc(p.name)}</h2><p>${esc(p.desc)} ${rp(p.price)}</p>${sizes()}<button class="btn" data-add="${esc(p.id)}">+ Add to cart</button> <button data-close>Close</button>`;$('#quick').showModal()}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b){if(!e.target.closest('#cart'))openCart(false);return}
 const d=b.dataset;
 if(b.id=='cartBtn')openCart(true);
 else if('close' in d){openCart(false);$('#quick').close()}
 else if(d.size){size=d.size;document.querySelectorAll('[data-size]').forEach(x=>{const on=x.dataset.size==size;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})}
 else if(d.angle){angle=+d.angle;hero()}
 else if(d.pick){sel=d.pick;angle=0;hero()}
 else if(d.quick)quick(d.quick);
 else if(d.add){const c=cart.find(x=>x.id==d.add&&x.size==size);c?c.qty++:cart.push({id:d.add,size,qty:1});save('cart',cart);drawCart();$('#quick').close();toast(`Added size ${size} to cart`)}
 else if(d.qty){const c=cart[d.qty];c.qty+=+d.d;if(c.qty<1)cart.splice(d.qty,1);save('cart',cart);drawCart()}
});
addEventListener('keydown',e=>{if(e.key=='Escape')openCart(false)});
$('#news').onsubmit=e=>{e.preventDefault();e.target.reset();toast('Demo signup: no email was sent or stored.')};
$('#posts').innerHTML=posts.map(n=>`<article><h3>${esc(n.title)}</h3><p>${esc(n.body)}</p></article>`).join('')||'<p>No updates yet.</p>';
addEventListener('hashchange',route);addEventListener('resize',()=>{const a=$('#nav a[aria-current]');Object.assign($('#pill').style,{width:a.offsetWidth+'px',transform:`translateX(${a.offsetLeft}px)`})});
addEventListener('storage',()=>location.reload());
route();drawCart();document.fonts.ready.then(()=>dispatchEvent(new Event('resize')));
