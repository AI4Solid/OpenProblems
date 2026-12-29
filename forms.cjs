const fs=require('node:fs')
const field=(id,label,description='',type='input',required=true)=>({id,label,description,type,required})
const submitter=field('submitter','Submitted by','Name or GitHub handle. This may differ from the authors.')
const source=field('source','Primary source','Public HTTPS URL or DOI. For a newly posed question, enter Original.')
const problem=field('problem','Problem ID','Example: AI4Solid-0004')
const forms={
 problem:{name:'Propose a problem',description:'Introduce a solid mechanics question and credit its origin.',fields:[
 field('title','Problem title'),field('field','Field','For example, nonlinear elasticity'),
 field('category','Problem class','',['Open research','Conjecture','Conjecture family','Problem family','Research programme','Foundational theory','Newly posed','Classical']),
 field('dimension','Dimension','',['3D','2D','1D','General']),
 field('summary','One-sentence question'),field('statement','Problem statement','Include assumptions, loading, boundary conditions and the precise target. Use LaTeX for equations.','textarea'),
 field('origin','Origin and attribution','Credit the proposer, original literature and where you found the question.','textarea'),source,submitter]},
 progress:{name:'Register research progress',description:'Link a paper, proof, computation or experiment to an existing problem.',fields:[
 problem,field('version','Problem version','Use the version shown on the problem page, e.g. 1.0.0.'),
 field('title','Contribution title'),field('authors','Authors','Credit all authors in publication order.'),
 field('published','Publication date','YYYY-MM-DD or YYYY for historical work.'),
 field('type','Contribution type','',['Partial result','Full solution claimed','Special case','Counterexample','Numerical evidence','Experimental evidence','Formal statement','Formal proof','Objection','Correction','Other']),
 {...source,description:'Public HTTPS URL or DOI.'},field('additional','Additional links','One HTTPS URL or DOI per line for the same work.','textarea',false),
 field('publication','Publication status','',['Not reported','Preprint','Under review','Accepted','Published','Withdrawn','Retracted','Software or data']),
 field('peer','Peer review','Only report an explicit statement.',['Not reported','Peer-reviewed','Not peer-reviewed']),
 field('formal','Formal verification','Give system, scope and author claim, e.g. Lean 4, Theorem 1. Leave blank if unspecified.','input',false),
 field('evidence','Evidence for status','Cite a public source for peer review or formal verification.','input',false),submitter]},
 correction:{name:'Report a correction',description:'Correct a problem, attribution, link or research record.',fields:[
 field('target','Problem or record ID','Example: AI4Solid-0004-R001'),
 field('part','Affected field','',['Statement','Attribution','Title','Date','Source link','Reported status','Duplicate','Withdrawal','Other']),
 field('before','Current entry','Identify the exact passage or value.','textarea'),
 field('after','Proposed correction','Explain the change. Register a scientific objection as research progress.','textarea'),
 field('source','Supporting source','Public HTTPS URL or DOI if available.','input',false),submitter]}
}
module.exports=forms
if(require.main===module){
 const dir='.github/ISSUE_TEMPLATE/'
 fs.mkdirSync(dir,{recursive:true})
 function emit(path,data){
 if(process.argv.includes('--check')){
 if(fs.readFileSync(path,'utf8').replaceAll('\r\n','\n')!==data)throw Error('Regenerate '+path)
 }else fs.writeFileSync(path,data)
 }
 const q=JSON.stringify
 for(let [id,f] of Object.entries(forms)){
 let y='name: '+q(f.name)+'\ndescription: '+q(f.description)+'\ntitle: "[OPSM '+id+'] "\nbody:\n  - type: markdown\n    attributes:\n      value: "Public metadata only. Registration does not certify results. Do not include private information."\n'
 for(let a of f.fields){
 const drop=Array.isArray(a.type)
 y+='  - type: '+(drop?'dropdown':a.type)+'\n    id: '+(a.id==='title'?'work_title':a.id)+'\n    attributes:\n      label: '+q(a.label)+'\n'
 if(a.description)y+='      description: '+q(a.description)+'\n'
 if(drop)y+='      options:\n'+a.type.map(v=>'        - '+q(v)+'\n').join('')
 y+='    validations:\n      required: '+a.required+'\n'
 }
 emit(dir+id+'.yml',y)
 }
 emit(dir+'config.yml','blank_issues_enabled: false\n')
 emit('site/forms.json',q(forms,null,2)+'\n')
 emit('site/forms.js' ,'const forms = '+q(forms)+';\n')
}
