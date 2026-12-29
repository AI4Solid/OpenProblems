function publicLink(value){
 const doi=/^10\.\d{4,9}\/\S+$/i.test(value)
 if(!doi&&!/^https:\/\/[^\s\\]+$/i.test(value))throw Error('Use a public HTTPS URL or DOI.')
 const u=new URL(doi?'https://doi.org/'+value:value)
 if(!u.hostname.includes('.')||u.username||u.password)throw Error('Invalid source URL.')
 return u.href
}
function key(s){
 const u=new URL(publicLink(s))
 if(['doi.org','dx.doi.org'].includes(u.hostname))return 'doi:'+u.pathname.toLowerCase()
 return u.origin+u.pathname.replace(/\/$/,'')+u.search
}
function checkForm(schema,kind,a,data){
 for(const f of schema.fields){
 const v=a[f.id]
 if(!v){if(f.required)throw Error('Missing '+f.label);continue}
 if(typeof v!=='string'||(f.type!=='textarea'&&/[\r\n]/.test(v))||/^### /m.test(v)||v==='_No response_')throw Error('Invalid '+f.label)
 if(Array.isArray(f.type)&&!f.type.includes(v))throw Error('Unknown '+f.label)
 }
 if(a.source&&!(kind==='problem'&&a.category==='Newly posed'&&a.source==='Original'))publicLink(a.source)
 const all=data.flatMap(p=>p.records)
 if(kind==='correction'){
 if(![...data,...all].some(r=>r.id===a.target))throw Error('Unknown correction target.')
 if(a.before===a.after)throw Error('Specify a change.')
 }
 if(kind==='problem'&&data.some(p=>p.title.toLowerCase()===a.title.toLowerCase()))throw Error('Problem title already registered.')
 if(kind!=='progress')return []
 const p=data.find(p=>p.id===a.problem)
 if(!p||p.version!==a.version)throw Error('Check the problem ID and version.')
 const d=a.published
 if(!/^[1-9]\d{3}(-\d\d-\d\d)?$/.test(d)||!Number.isFinite(Date.parse(d))||!new Date(d).toISOString().startsWith(d))throw Error('Use a real date (YYYY or YYYY-MM-DD).')
 if((a.peer!=='Not reported'||a.formal)&&!a.evidence)throw Error('Include evidence for the reported status.')
 if(a.evidence)publicLink(a.evidence)
 const links=[a.source,...(a.additional||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean)].map(publicLink)
 if(new Set(links.map(key)).size!==links.length)throw Error('Repeated link in this entry.')
 for(const r of p.records)if(Object.values(r.links).some(x=>links.map(key).includes(key(x))))throw Error('Already registered as '+r.id+'. Use the correction form for updates.')
 return links
}
if(typeof module!=='undefined')module.exports={checkForm,publicLink}
