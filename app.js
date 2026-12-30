const $=id=>document.getElementById(id);
const esc=s=>s.replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';');
let all=[], shown=20;
const nameCount={};
const date=s=>new Date(s).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const money=n=>n>=1e7?'₹'+(n/1e7).toLocaleString('en-IN',{maximumFractionDigits:2})+' crore':'₹'+(n/1e5).toLocaleString('en-IN')+' lakh';

function card({c,why}){
  const note={'old name':'Matched a former name','similar spelling':'Close spelling','near number':'Close company number'}[why];
  const twins=nameCount[c.name]-1;
  return `<li>
    <div class="top"><h2>${esc(c.name)}</h2><span class="status s-${c.status.split(' ')[0]}">${esc(c.status)}</span></div>
    ${c.old_name?`<p class="old">Formerly ${esc(c.old_name)}</p>`:''}
    <dl><div><dt>State</dt><dd>${esc(c.state)}</dd></div>
    <div><dt>Incorporated</dt><dd>${date(c.incorporated)}</dd></div>
    <div><dt>Paid-up capital</dt><dd>${money(+c.paid_up_capital_inr)}</dd></div></dl>
    <div class="foot"><span>${c.company_number}</span><button data-copy="${c.company_number}">Copy number</button></div>
    ${note||twins?`<p class="note">${[note,twins?`${twins} other ${twins>1?'companies have':'company has'} this exact name. Check the number.`:''].filter(Boolean).join('. ')}</p>`:''}
  </li>`;
}
function render(){
  const query=$('q').value.trim(), state=$('state').value, status=$('status').value;
  const found=query?search(all,query):all.map(c=>({c,why:''}));
  const list=found.filter(r=>(!state||r.c.state===state)&&(!status||r.c.status===status));
  const p=new URLSearchParams(Object.entries({q:query,state,status}).filter(e=>e[1]));
  history.replaceState(null,'',p.size?'?'+p:location.pathname);
  $('examples').hidden=!!query;
  $('clear').hidden=!(query||state||status);
  $('count').textContent=list.length?(query?`${list.length} ${list.length>1?'matches':'match'}`:`${list.length} companies. Type above to search.`):'';
  $('results').innerHTML=list.slice(0,shown).map(card).join('');
  $('more').hidden=list.length<=shown;
  $('empty').hidden=list.length>0;
  if(!list.length) $('empty').innerHTML=found.length
    ?`<h2>No matches with these filters</h2><p>${found.length} ${found.length>1?'companies match':'company matches'} without them.</p><button id="drop">Remove filters</button>`
    :`<h2>No company found</h2><p>Try one distinctive word from the name, a former name, or the 21-character company number. Very long entries work better shortened.</p>`;
}
const reset=()=>{shown=20;render();};
document.addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  if(b.dataset.copy) navigator.clipboard.writeText(b.dataset.copy).then(()=>b.textContent='Copied',()=>b.textContent='Select the number to copy');
  if(b.dataset.q){$('q').value=b.dataset.q;reset();}
  if(b.id==='drop'){$('state').value=$('status').value='';reset();}
  if(b.id==='clear'){$('q').value=$('state').value=$('status').value='';reset();$('q').focus();}
  if(b.id==='more'){shown+=20;render();}
});
function start(){
  all=parseCSV(COMPANY_CSV).sort((a,b)=>a.name.localeCompare(b.name));
  all.forEach(c=>nameCount[c.name]=(nameCount[c.name]||0)+1);
  const p=new URLSearchParams(location.search);
  for(const key of ['state','status']){
    [...new Set(all.map(c=>c[key]))].sort().forEach(v=>$(key).add(new Option(v,v)));
    $(key).value=p.get(key)||''; if($(key).selectedIndex<0) $(key).value='';
    $(key).onchange=reset;
  }
  $('q').value=(p.get('q')||'').slice(0,120);
  let timer; $('q').oninput=()=>{clearTimeout(timer);timer=setTimeout(reset,120);};
  render();
}
if(typeof COMPANY_CSV==='string') start();
else $('count').textContent='The company list is missing. Check that data.js is next to index.html.';
