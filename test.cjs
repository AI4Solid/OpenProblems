const assert=require('node:assert/strict'),fs=require('node:fs'),{prepare}=require('./intake.cjs'),forms=require('./forms.cjs')
const input={title:'Example submission',authors:'Example author',submitter:'example',published:'2024-02-29',problem:'AI4Solid-0004',version:'1.0.0',source:'10.1234/example',field:'Elasticity',origin:'Example',summary:'Test?',statement:'A sample question.',target:'AI4Solid-0004-R001',before:'Existing text',after:'Revised text'}
function body(k,changes={}){
 const values={...input,...changes}
 return forms[k].fields.map(f=>'### '+f.label+'\n\n'+(values[f.id]??(Array.isArray(f.type)?f.type[0]:'_No response_'))).join('\n\n')
}
for(const kind of Object.keys(forms))assert.equal(prepare(body(kind)).kind,kind)
for(const x of [{problem:'AI4Solid-9999'},{version:'0'},{published:'2025-02-29'},{authors:''},{source:'javascript:void(0)'},{additional:'https://doi.org/10.1234/EXAMPLE'},{source:'10.5281/zenodo.25554554'},{peer:'Peer-reviewed'},{formal:'Lean'}])assert.throws(()=>prepare(body('progress',x)))
assert.throws(()=>prepare(body('correction',{target:'AI4Solid-0004-R999'})))
assert.equal(prepare(body('problem',{category:'Newly posed',source:'Original'})).source,'Original')
assert.equal(prepare(body('progress',{formal:'Lean 4',evidence:'https://example.org'})).record.formal_verification,'Lean 4')
if(process.argv[2]){
 const {execFileSync}=require('node:child_process'),path=require('node:path')
 const cwd=fs.mkdtempSync(path.resolve(process.argv[2],'smf-'))
 for(const f of ['catalog.cjs','listing.cjs','editorial.json','problems','site','vendor','build.cjs','forms.cjs','intake.cjs','register.cjs'])fs.cpSync(f,path.join(cwd,f),{recursive:true})
 function run(...args){execFileSync(process.execPath,args,{cwd,stdio:'inherit'})}
 for(const k of Object.keys(forms)){
 fs.writeFileSync(path.join(cwd,k+'.md'),body(k))
 if(k==='problem')process.env.SMF_POSITION='2'
 run('register.cjs',k+'.md','--approve')
 delete process.env.SMF_POSITION
 }
 run('build.cjs')
 const data=JSON.parse(fs.readFileSync(path.join(cwd,'site/index.json')))
 assert.equal(JSON.parse(fs.readFileSync(path.join(cwd,'editorial.json')))[1],data.find(p=>p.title===input.title).id)
 assert(data.some(p=>p.records.some(r=>r.title===input.title)))
 assert.equal(fs.readdirSync(path.join(cwd,'corrections')).length,1)
}
console.log('Intake checks passed')
