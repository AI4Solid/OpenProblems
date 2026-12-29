const fs=require('node:fs')
function ordered(data){
 const ids=JSON.parse(fs.readFileSync('editorial.json','utf8'))
 const byId=new Map(data.map(p=>[p.id,p]))
 if(new Set(ids).size!==data.length||ids.length!==data.length||ids.some(id=>!byId.has(id)))
  throw Error('editorial.json must include each registered problem exactly once')
 return ids.map(id=>byId.get(id))
}
function status(p){
 const r=p.records[0]
 if(!r)return 'No research recorded'
 const tag={
 'Partial result':'Partial solution (author claimed)',
 'Full solution claimed':'Solution (author claimed)',
 'Local solution claimed':'Local solution (author claimed)',
 'Formal proof':'Formal proof (author claimed)',
 'Counterexample':'Counterexample (author claimed)'
 }[r.type]||r.type
 return (['Withdrawn','Retracted'].includes(r.publication)?r.publication:tag)+' · '+r.published
}
function compact(p){
 return {id:p.id,n:p.n,title:p.title,summary:p.summary,field:p.field,category:p.category,
 status:status(p),published:p.records[0]?.published||'',count:p.records.length,
 search:[p.id,p.title,p.summary,p.field,p.category,p.dimension,...p.tags,...p.records.flatMap(r=>[r.authors,r.title,...Object.values(r.links)])].join(' ').toLowerCase()}
}
module.exports={ordered,status,compact}
