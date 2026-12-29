const el=id=>document.getElementById(id),params=new URLSearchParams(location.search)
const kind=Object.hasOwn(forms,params.get('kind'))?params.get('kind'):'problem'
const schema=forms[kind],form=el('entry')
const target=params.get('id')||'',p=registryData.find(p=>p.id===target.split('-R')[0])
for(const [id,f] of Object.entries(forms)){
 const a=document.createElement('a')
 a.href='?kind='+id+'&id='+encodeURIComponent(target)
 a.textContent=f.name
 if(kind===id)a.setAttribute('aria-current','page')
 el('tabs').append(a)
}
el('heading').textContent=schema.name
el('intro').textContent=schema.description+' Required fields are marked *.'
for(const f of schema.fields){
 const label=document.createElement('label'),drop=Array.isArray(f.type)
 label.textContent=f.label+(f.required?' *':'')
 const hint=document.createElement('span')
 hint.textContent=f.description
 const input=document.createElement(drop?'select':f.type)
 if(drop)for(const v of f.type)input.add(new Option(v,v))
 input.required=f.required
 input.name=f.id
 if(f.id==='problem'&&p)input.value=p.id
 if(f.id==='version'&&p)input.value=p.version
 if(f.id==='target')input.value=target
 label.append(hint,input)
 form.append(label)
}
const go=document.createElement('button')
go.textContent='Preview GitHub Issue'
form.append(go)
let url
form.oninput=()=>{
 el('result').hidden=true
 el('message').textContent=''
 if(url)URL.revokeObjectURL(url)
}
form.onsubmit=e=>{
 e.preventDefault()
 const a=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]))
 try{
 checkForm(schema,kind,a,registryData)
 const body=schema.fields.map(f=>'### '+f.label+'\n\n'+(a[f.id]||'_No response_')).join('\n\n')
 el('message').textContent='Draft ready. Registration does not certify any scientific claim.'
 const issue=new URL('https://github.com/AI4Solid/OpenProblems/issues/new')
 issue.searchParams.set('template',kind+'.yml')
 issue.searchParams.set('title','[OPSM '+kind+'] '+(a.title||a.target||kind).slice(0,120))
 const basic=issue.href
 for(const [k,v] of Object.entries(a))if(v)issue.searchParams.set(k==='title'?'work_title':k,v)
 const long=issue.href.length>6500
 el('submitIssue').href=long?basic:issue.href
 el('transfer').textContent=long?'Long draft. Copy the answers below into the matching GitHub fields.':'Check the prefilled fields on GitHub, including dropdowns. Copy any missing values from the draft below.'
 el('result').hidden=false
 document.querySelector('textarea[readonly]').value=body
 const link=document.querySelector('a[download]')
 if(url)URL.revokeObjectURL(url)
 link.href=url=URL.createObjectURL(new Blob([body],{type:'text/markdown'}))
 link.download='OPSM-'+kind+'.md'
 }catch(error){el('message').textContent=error.message}
 el('message').scrollIntoView({block:'center'})
}
