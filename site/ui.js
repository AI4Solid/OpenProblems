const b=document.querySelector('#copy')
if(b)b.onclick=async()=>{
 let t=document.querySelector('textarea')
 if(!t.value.startsWith('Investigate'))t.value='Investigate the following problem. State assumptions, cite sources and distinguish existing claims from your own results.\n\n'+t.value
 try{await navigator.clipboard.writeText(t.value);b.textContent='Copied ✓'}
 catch{t.hidden=false;t.select();b.textContent=document.execCommand('copy')?'Copied ✓':'Press Ctrl+C'}
 setTimeout(()=>b.textContent='Copy AI prompt',2500)
}
const instructions=document.querySelector('#instructions')
if(instructions){
 const guide=document.querySelector('#guide'),shareURL=document.querySelector('#shareURL')
 const live=location.protocol==='https:'&&location.hostname==='ai4solid.github.io'
 const url=live?new URL('./',location.href).href:'https://ai4solid.github.io/OpenProblems/'
 if(live)document.querySelector('#shareNote').textContent='Invite a colleague to explore open problems in solid mechanics.'
 shareURL.value=url
 function copy(button,field){
  const label=button.textContent
  let timer
  button.onclick=async()=>{
   clearTimeout(timer)
   try{await navigator.clipboard.writeText(field.value);button.textContent='Copied ✓'}
   catch{
    field.hidden=false
    field.select()
    let ok=false
    try{ok=document.execCommand('copy')}catch{}
    field.hidden=ok
    button.textContent=ok?'Copied ✓':'Select and copy below'
   }
   timer=setTimeout(()=>button.textContent=label,2400)
  }
 }
 copy(instructions,guide)
 const title='Open Problems in Solid Mechanics'
 guide.value='Help me contribute to Open Problems in Solid Mechanics. Read the following guide, then ask which problem or result I want to submit if I have not specified one. If you cannot access the registry files, ask me to attach index.json and forms.json. Return a draft for review.\n\n'+(live?'Registry: '+url+'\n':'')+guide.value
 const u=encodeURIComponent(url),t=encodeURIComponent(title)
 const social=document.querySelector('#social')
 for(const [name,href] of Object.entries({
  X:'https://twitter.com/intent/tweet?text='+t+'&url='+u,
  LinkedIn:'https://www.linkedin.com/sharing/share-offsite/?url='+u,
  Bluesky:'https://bsky.app/intent/compose?text='+t+'%20'+u,
  WhatsApp:'https://wa.me/?text='+t+'%20'+u,
  Email:'mailto:?subject='+t+'&body='+t+'%0A'+u
 })){
  const a=document.createElement('a')
  a.href=href;a.textContent=name;a.target='_blank';a.rel='noopener noreferrer';social.append(a)
 }
 const button=document.createElement('button')
 button.textContent='Copy link';social.append(button);copy(button,shareURL)
}
