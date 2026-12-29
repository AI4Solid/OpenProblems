const fs=require('node:fs'),forms=require('./forms.cjs'),{checkForm,publicLink}=require('./site/check.js')
function catalogue(){
 return fs.readdirSync('problems').filter(n=>n!=='In_Preparation').map(n=>{
 const dir='problems/'+n+'/',read=f=>JSON.parse(fs.readFileSync(dir+f,'utf8'))
 return {...read('metadata.json'),records:!fs.existsSync(dir+'records')?[]:fs.readdirSync(dir+'records').map(f=>read('records/'+f))}
 })
}
function prepare(body,data=catalogue(),issue=null){
 const parts=body.replaceAll('\r\n','\n').split(/^### (.+?)\s*$/gm)
 const labels=parts.filter((_,i)=>i%2)
 const kind=Object.keys(forms).find(k=>forms[k].fields[0].label===labels[0])
 if(!kind||parts[0].trim()||new Set(labels).size!==labels.length)throw Error('Invalid Issue headings.')
 const fields=forms[kind].fields,a={}
 let prev=-1
 for(let i=0;i<labels.length;i++){
 const j=fields.findIndex(f=>f.label===labels[i])
 if(j<=prev)throw Error('Unexpected or reordered heading.')
 prev=j
 const v=parts[i*2+2].trim()
 a[fields[j].id]=v==='_No response_'?'':v
 }
 const links=checkForm(forms[kind],kind,a,data)
 const next=(items,len)=>String(Math.max(0,...items.map(x=>Number(x.id.slice(-len))))+1).padStart(len,'0')
 const common={method:'Community',submitted_by:a.submitter,issue,prepared_at:new Date().toISOString()}
 if(kind==='correction')return {kind,...common,...a}
 if(kind==='problem'){
 const id='AI4Solid-'+next(data,4)
 return {kind,metadata:{id,title:a.title,dimension:a.dimension,field:a.field,category:a.category,summary:a.summary,origin:a.origin,tags:[],version:'1.0.0',language:'en',...common},statement:a.statement,source:a.source}
 }
 const p=data.find(p=>p.id===a.problem)
 return {kind,record:{id:p.id+'-R'+next(p.records,3),problem_id:p.id,problem_version:p.version,title:a.title,authors:a.authors,published:a.published,type:a.type,publication:a.publication,peer_review:a.peer,formal_verification:a.formal||'Not reported',evidence:a.evidence?publicLink(a.evidence):null,links:Object.fromEntries(links.map((url,i)=>[new URL(url).hostname+' · '+(i+1),url])),registered:null,...common}}
}
module.exports={prepare,catalogue}
if(require.main===module){
 try{
 const arg=process.argv[2]
 const issue=arg==='--event'?JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH,'utf8')).issue:null
 const draft=prepare(issue?issue.body:fs.readFileSync(arg,'utf8'),catalogue(),issue?.html_url)
 if(issue)console.log('Valid '+draft.kind+' submission. Awaiting registration.')
 else if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(draft,null,2),{flag:'wx'})
 else console.log(JSON.stringify(draft,null,2))
 }catch(e){console.error(e.message);process.exitCode=1}
}
