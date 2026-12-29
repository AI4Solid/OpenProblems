// Maintainer-only. Run on reviewed Markdown, never from an Issue workflow.
const fs=require('node:fs'),{prepare}=require('./intake.cjs')
const [file,flag,issue]=process.argv.slice(2)
if(flag!=='--approve')throw Error('Review the draft first, then pass --approve.')
if(issue&&!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/issues\/[1-9]\d*$/.test(issue))throw Error('Invalid Issue URL')
const draft=prepare(fs.readFileSync(file,'utf8'),undefined,issue||null)
const stamp=new Date().toISOString()
const save=(file,data)=>fs.writeFileSync(file,JSON.stringify(data,null,2)+'\n',{flag:'wx'})
if(draft.kind==='progress'){
 const r=draft.record
 r.registered=stamp
 fs.mkdirSync('problems/'+r.problem_id.slice(9)+'/records',{recursive:true})
 save('problems/'+r.problem_id.slice(9)+'/records/'+r.id.split('-').pop()+'.json',r)
 console.log('Registered '+r.id)
}else if(draft.kind==='problem'){
 const p=draft.metadata
 p.registered=stamp
 const ids=require('./catalog.cjs').ordered(require('./intake.cjs').catalogue()).map(p=>p.id)
 const position=Number(process.argv[5]||process.env.SMF_POSITION||ids.length+1)
 if(!Number.isInteger(position)||position<1||position>ids.length+1)throw Error('Invalid position')
 ids.splice(position-1,0,p.id)
 const dir='problems/'+p.id.slice(9)
 fs.mkdirSync(dir)
 fs.mkdirSync(dir+'/records')
 save(dir+'/metadata.json',p)
 fs.writeFileSync(dir+'/problem.md','# '+p.id+' · '+p.title+'\n\n## Question\n\n'+draft.statement+'\n')
 fs.writeFileSync(dir+'/references.md',p.origin+'\n\n'+draft.source+'\n')
 fs.writeFileSync('editorial.json',JSON.stringify(ids,null,2)+'\n')
 console.log('Registered '+p.id+' at '+position)
}else{
 fs.mkdirSync('corrections',{recursive:true})
 const path='corrections/'+draft.target+'-'+Date.now()+'.json'
 save(path,{...draft,status:'pending'})
 console.log('Queued '+path+'. Apply the correction manually after checking the source.')
}
