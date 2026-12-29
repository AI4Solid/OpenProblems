const el=id=>document.getElementById(id)
const params=new URLSearchParams(location.search)
const q=el('search'),field=el('field'),order=el('order'),dir=el('direction')
for(const f of [...new Set(entries.map(p=>p.field))].sort())field.add(new Option(f,f))
for(const control of [q,field,order,dir]){
 const v=params.get(control.id)
 if(v&&(control===q||Array.from(control.options).some(o=>o.value===v)))control.value=v
 control.addEventListener(control===q?'input':'change',()=>{page=1;render()})
}
let page=Number(params.get('page'))||1
function draw(p){
 const card=el('sample').content.firstElementChild.cloneNode(true)
 card.href=p.n+'/index.html'
 for(const [i,x] of [p.id+' · '+p.status,p.title+' ↗',p.summary,p.field+' · '+p.category,p.count+(p.count===1?' record':' records')].entries())card.children[i].textContent=x
 return card
}
function render(){
 const labels={difficulty:['Hardest first','Easiest first'],registration:['Newest first','Oldest first'],publication:['Newest first','Oldest first']}
 labels[order.value].forEach((s,i)=>dir.options[i].textContent=s)
 const list=entries.filter(p=>(!field.value||p.field===field.value)&&p.search.includes(q.value.trim().toLowerCase()))
 const sign=dir.value==='desc'?1:-1
 if(order.value==='difficulty'){if(sign<0)list.reverse()}
 else list.sort((a,b)=>{
 if(order.value==='registration')return sign*(Number(b.n)-Number(a.n))
 if(!a.published||!b.published)return Number(!!b.published)-Number(!!a.published)
 return sign*b.published.localeCompare(a.published)||b.id.localeCompare(a.id)
 })
 const pages=Math.max(1,Math.ceil(list.length/10))
 page=Math.max(1,Math.min(pages,Math.floor(page)))
 el('list').replaceChildren(...list.slice(10*(page-1),10*page).map(draw))
 el('total').textContent=list.length
 el('empty').hidden=!!list.length
 el('position').textContent='Page '+page+' of '+pages
 el('previous').disabled=page===1
 el('next').disabled=page===pages
 const state=new URLSearchParams({search:q.value,field:field.value,order:order.value,direction:dir.value,page})
 try{history.replaceState(null,'','?'+state)}catch{}
}
for(const [id,step] of [['previous',-1],['next',1]])el(id).onclick=()=>{page+=step;render();scrollTo(0,0)}
el('clear').onclick=()=>{q.value=field.value='';page=1;render()}
render()
