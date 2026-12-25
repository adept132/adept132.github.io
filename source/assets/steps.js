const times=document.querySelectorAll('.times button')
for (const b of times) b.onclick=()=>{
 for(const t of times)t.setAttribute('aria-pressed',String(t===b))
 document.querySelectorAll('.state').forEach((x,i)=>x.hidden=i!==Number(b.dataset.step))
 document.querySelector('#frames').dataset.step=b.dataset.step
}
