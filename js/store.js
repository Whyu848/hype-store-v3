const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const toast=m=>{const t=$('#toast');t.textContent=m;t.className='show';clearTimeout(t.t);t.t=setTimeout(()=>t.className='',2200)};
const P=(id,name,price,fit,color,desc)=>({id,name,price,fit,color,desc});
const SEED={products:[
P('p1','Obsidian Collar Short-Sleeve Tee',389000,'men','#20232b','Heavyweight cotton pique, boxy fit.'),
P('p2','Olive Knit Polo Tee',429000,'men','#6f6b45','Structured knit with a ribbed collar.'),
P('p3','Terracotta Cropped Collar Tee',359000,'women','#c4603f','Textured jersey, cropped fit.'),
P('p4','Cream Relaxed Polo Tee',379000,'women','#e8dcc8','Relaxed fit with a crisp collar.')],
posts:[{id:'n1',title:'Keep your collar crisp',body:'Dry flat and smooth the collar by hand while damp.'},{id:'n2',title:'Drop 01 is live',body:'Four collared tees in ink, olive, terracotta and cream.'}]};
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem('hy_'+k));return Array.isArray(v)?v:structuredClone(d)}catch{setTimeout(()=>toast('Saved data could not be read. Showing defaults.'),50);return structuredClone(d)}};
const save=(k,v)=>{try{localStorage.setItem('hy_'+k,JSON.stringify(v));return true}catch{toast('Could not save. Allow browser storage and retry.');return false}};
const rp=n=>'Rp'+Number(n).toLocaleString('id-ID');
// angle: 0 front, 1 back, 2 collar detail, 3 folded
const shirt=(p,a=0)=>`<svg viewBox="${a==2?'60 10 80 80':'0 0 200 220'}" role="img" aria-label="${esc(p.name)}, ${['front','back','collar','folded'][a]} view"><g fill="${esc(p.color)}" stroke="#aaa" stroke-width="1.5">${a==3?'<rect x="45" y="35" width="110" height="150" rx="8"/>':'<path d="M70 30L25 55 15 105l33 10 7-20v105h90V95l7 20 33-10-10-50-45-25q-30 14-60 0z"/>'}<path d="${a==1?'M70 30q30 25 60 0l-5-10q-25 10-50 0z':'M70 30l8-12 22 20 22-20 8 12-13 25-17-17-17 17z'}"/></g>${a==1?'':'<path d="M100 40v50" stroke="#ddd"/><circle cx="100" cy="52" r="2" fill="#fff"/><circle cx="100" cy="70" r="2" fill="#fff"/>'}</svg>`;
document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".html"]');if(!a||e.ctrlKey||e.metaKey||CSS.supports('view-transition-name','x')||matchMedia('(prefers-reduced-motion:reduce)').matches)return;e.preventDefault();document.body.classList.add('leave');setTimeout(()=>location.href=a.href,240)});
addEventListener('pageshow',()=>document.body.classList.remove('leave'));
