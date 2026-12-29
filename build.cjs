const fs=require('fs'),{marked}=require('marked'),k=require('./vendor/katex.min.js')
const read=f=>fs.readFileSync(f,'utf8'),json=f=>JSON.parse(read(f)),write=(f,s)=>fs.writeFileSync('site/'+f,s)
const html=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function md(s){
 let math=[]
 let raw=s.replace(/(\$\$?)([\s\S]*?)\1/g,(_,d,x)=>'MATHITEM'+(math.push(k.renderToString(x.trim(),{displayMode:d.length===2}))-1)+'END')
 return marked(raw).replace(/MATHITEM(\d+)END/g,(_,i)=>math[i])
}
const data=fs.readdirSync('problems').filter(n=>n!=='In_Preparation').map(n=>{
 let root='problems/'+n+'/',p=json(root+'metadata.json')
 if(p.id!='AI4Solid-'+n||!p.origin||!p.summary||!p.title||!p.version)throw Error(n)
 let records=(fs.existsSync(root+'records')?fs.readdirSync(root+'records'):[]).map(f=>{
 let r=json(root+'records/'+f)
 if(r.id!=p.id+'-'+f.slice(0,-5)||r.problem_id!==p.id||!r.authors||!r.title||!r.registered||!r.published||!Object.keys(r.links).length||Object.values(r.links).some(x=>!x.startsWith('https://')))throw Error(f)
 return r}).sort((a,b)=>b.published.localeCompare(a.published))
 return {...p,n,records,body:read(root+'problem.md'),refs:read(root+'references.md')}
}).sort((a,b)=>(b.records[0]?.published||'').localeCompare(a.records[0]?.published||''))
write('registry.js','const registryData = '+JSON.stringify(data.map(({id,title,version,records})=>({id,title,version,records:records.map(({id,links})=>({id,links}))})))+';\n')
write('index.json',JSON.stringify(data,null,2))
function page(p,body,file){
 let d=p?'../':'',home=d+'index.html'
 write(file||((p?p.n+'/':'')+'index.html'),`<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1"><title>${p?html(p.title):file?'Problems · Open Problems in Solid Mechanics':'Open Problems in Solid Mechanics'} · AI4Solid</title>${!file&&!p?'<meta name="description" content="Browse open problems in solid mechanics, from elasticity and fracture to material instabilities. Find precise statements, original sources and proposed solutions."><link rel="alternate" type="text/plain" href="join.txt" title="Agent instructions">':''}<link rel=stylesheet href="${d}katex.min.css"><link rel=stylesheet href="${d}style.css"><header><nav><a class=logo href="${home}">AI<b>4</b>Solid</a><a href="${d}problems.html">Problems</a><a href="${home}#agents">For AI</a><a href="${d}contribute.html">Contribute</a><a href="https://github.com/AI4Solid/OpenProblems">GitHub ↗</a></nav></header><main>${body}</main><footer><strong>Open Problems in Solid Mechanics · AI4Solid</strong> &nbsp; <a class=link href="${d}index.json">Problem index (JSON)</a>
<p>This registry is provided for research and reference. Inclusion does not imply endorsement. Solution, peer review and formal verification claims are attributed to the cited sources. AI4Solid does not independently verify them or guarantee that entries are complete, accurate or current.</p>
<p>© 2026 AI4Solid. Original site content and design. Cited works, software and contributed materials remain subject to their respective rights and licenses.</p><div class="contact"><div><strong>Siyuan Song</strong> · Ph.D. in Solid Mechanics (Brown University)<br>I welcome research collaborations in solid mechanics.</div><a class=link href="mailto:songsiyuanxjtu@gmail.com">songsiyuanxjtu@gmail.com ↗</a></div></footer><script src="${d}ui.js"></script></html>`)
}
function row(p,r,full=false){
 return `<section id="${r.id}" class=row><time>${r.published}</time><div><small>${r.id} · ${r.type}</small><h3><a href="${full?Object.values(r.links)[0]:p.n+'/index.html#'+r.id}">${html(r.title)}</a></h3>${html(r.authors)} · ${r.publication}${r.formal_verification==='Not reported'?'':' · '+html(r.formal_verification)}
 ${full?`<p>${Object.entries(r.links).map(([t,u])=>`<a class=link href="${html(u)}">${t} ↗</a>`).join(' &nbsp; ')} ${r.responds_to?` · <a href="#${r.responds_to}">Response to ${r.responds_to}</a>`:''}</p><details><summary>Reported status & registration</summary>Peer review — ${html(r.peer_review)}<br>Formal verification — ${html(r.formal_verification)}<br>${r.method} · ${r.registered} · Problem v${r.problem_version}${r.evidence?' · <a class=link href="'+html(r.evidence)+'">Status source</a>':''}${r.submitted_by?' · Submitted by '+html(r.submitted_by):''}${r.issue?' · <a class=link href="'+html(r.issue)+'">Issue</a>':''}</details><a class=link href="../contribute.html?kind=correction&id=${r.id}">Correct this record</a>`:''}</div></section>`
}
require('./listing.cjs')({data,page,write,html})
for(let p of data){
 fs.mkdirSync('site/'+p.n,{recursive:true})
 write(p.n+'/problem.md',p.body)
 let prompt=p.body+'\n\n'+p.refs+'\n\nRegistered works (author claims only)\n'+p.records.map(r=>[r.authors,r.title,r.published,...Object.values(r.links)].join(' · ')).join('\n')
 page(p,`<article><small>${p.id} &nbsp; / &nbsp; v${p.version} &nbsp; / &nbsp; ${html(require('./catalog.cjs').status(p))}</small><h1>${p.title}</h1><p>${html(p.field)} · ${html(p.origin)}</p><div class=tools><a href="#statement">Statement</a><a href="#records">Research (${p.records.length})</a><a href="#references">References</a><a href="../contribute.html?kind=progress&id=${p.id}">Register progress</a><a href="../contribute.html?kind=correction&id=${p.id}">Report correction</a><a href="problem.md">Markdown</a><button id=copy>Copy AI prompt</button></div><textarea hidden readonly>${html(prompt)}</textarea>${p.n==='0001'?'<p><a href="../0004/index.html">Inverse question → Strong Eshelby Conjecture</a></p>':''}<div id=statement>${md(p.body.slice(p.body.indexOf('## ')))}</div><h2 id=records>Research timeline</h2><p>Author-reported claims · No independent verification</p>${p.records.map(r=>row(p,r,true)).join('')}<h2 id=references>Origin & references</h2>${md(p.refs)}</article>`)
}
