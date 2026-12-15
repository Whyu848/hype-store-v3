const F={products:[['name','Name'],['price','Price (IDR)','number'],['fit','Fit',['men','women']],['color','Color','color'],['desc','Description']],posts:[['title','Title'],['body','Body']]};
let tab='products',edit=null;
const authed=()=>{try{return sessionStorage.hy_auth}catch{return window.auth}};
function draw(){
 if(!authed()){$('#app').innerHTML='<h1>Demo login</h1><p>Username <b>demo</b>, password <b>demo123</b>.</p><form id="login" class="fields"><label>Username<input name="u" required></label><label>Password<input name="p" type="password" required></label><button>Log in</button><p id="err" role="alert"></p></form>';return}
 const list=load(tab,SEED[tab]),cur=list.find(x=>x.id==edit)||{};
 $('#app').innerHTML=`<div class="row"><button data-tab="products" class="${tab=='products'?'on':''}">Products</button><button data-tab="posts" class="${tab=='posts'?'on':''}">Posts</button><button id="out">Log out</button></div><h2>${edit?'Edit':'New'} ${tab=='products'?'product':'post'}</h2><form id="item" class="fields">${F[tab].map(([k,l,t])=>`<label>${l} ${Array.isArray(t)?`<select name="${k}">${t.map(o=>`<option ${cur[k]==o?'selected':''}>${o}</option>`).join('')}</select>`:`<input name="${k}" type="${t||'text'}" value="${esc(cur[k])}" ${t=='number'?'min="1"':''} required>`}</label>`).join('')}<button>${edit?'Save changes':'Add'}</button>${edit?'<button type="button" data-edit="">Cancel</button>':''}</form>
 <div class="scroll"><table>${list.map(x=>`<tr><td>${esc(x.name||x.title)}<td><button data-edit="${esc(x.id)}">Edit</button> <button data-del="${esc(x.id)}">Delete</button></tr>`).join('')||'<tr><td>Nothing here yet. Add your first item above.</tr>'}</table></div>`;
}
document.addEventListener('submit',e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
 if(e.target.id=='login'){if(v.u!='demo'||v.p!='demo123'){$('#err').textContent='Wrong username or password. Use the demo details above.';return}window.auth=1;try{sessionStorage.hy_auth=1}catch{}}
 else{const list=load(tab,SEED[tab]);if(v.price)v.price=+v.price;const i=list.findIndex(x=>x.id==edit);i<0?list.push({id:'i'+Date.now(),...v}):list[i]={id:edit,...v};if(!save(tab,list))return;edit=null;toast('Saved')}
 draw()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tab){tab=d.tab;edit=null}else if('edit' in d)edit=d.edit||null;
 else if(d.del){if(b.textContent!='Confirm delete'){b.textContent='Confirm delete';return}if(save(tab,load(tab,SEED[tab]).filter(x=>x.id!=d.del)))toast('Deleted');edit=null}
 else if(b.id=='out'){window.auth=0;try{delete sessionStorage.hy_auth}catch{}}else return;
 draw()});
draw();
