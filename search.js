// Search logic only: no page code here, so it can be tested with Node.
const SUFFIX = new Set(['private','pvt','limited','ltd','llp','the']);
// Smooths out common spelling variants in Indian names (w/v, ee/i, double letters).
const sound = w => {
  const s = w.replace(/ph/g,'f').replace(/w/g,'v').replace(/ee/g,'i').replace(/oo/g,'u').replace(/(.)\1+/g,'$1');
  return s.length<3 ? w : s; // keep "zzzz" from shrinking to "z"
};
const words = s => s.toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9 ]+/g,' ').split(/\s+/).filter(w => w && !SUFFIX.has(w)).map(sound);
const cin = s => s.toUpperCase().replace(/[^A-Z0-9]/g,'');

// Edit distance; swapping two neighbouring letters counts as one mistake.
function distance(a,b){
  const d=[...Array(a.length+1)].map((_,i)=>[i]);
  for(let j=0;j<=b.length;j++) d[0][j]=j;
  for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++){
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]));
    if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]) d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);
  }
  return d[a.length][b.length];
}
const allowed = w => w.length<3?0:w.length<6?1:2;
function wordScore(q,w){
  if(q===w) return 1;
  if(w.startsWith(q)) return .9;
  const d=distance(q,w);
  if(d<=allowed(q)) return 1-d*.2;
  // half-typed word that also has a typo
  if(q.length>=4&&w.length>q.length&&distance(q,w.slice(0,q.length))<=1) return .6;
  return 0;
}
function nameScore(q,name){
  const n=words(name); if(!q.length||!n.length) return 0;
  const used=new Set(); let sum=0,hit=0;
  for(const t of q){
    let best=0,at=-1;
    n.forEach((w,i)=>{const s=used.has(i)?0:wordScore(t,w); if(s>best){best=s;at=i;}});
    if(best){used.add(at);sum+=best;hit++;}
  }
  let score = hit===q.length ? sum/q.length + .1*hit/n.length
            : hit/q.length>=.6 ? .5*sum/q.length : 0;
  // missing or extra spaces: "blue peak" vs "Bluepeak"
  const a=q.join(''), b=n.join('');
  if(a.length>=5){
    if(b.includes(a)) score=Math.max(score,.85);
    else if(distance(a,b)<=allowed(a)) score=Math.max(score,.7);
  }
  return score;
}
function search(list,query){
  const num=cin(query), q=words(query);
  const isNumber=/^[UL]?\d{5}/.test(num)||/^\d{4,}$/.test(num);
  if(isNumber){
    const exact=list.filter(c=>c.company_number.includes(num));
    const found=exact.length?exact:list.filter(c=>num.length>=18&&distance(num,c.company_number)<=2);
    return found.map(c=>({c,score:exact.length?1:.7,why:exact.length?'number':'near number'}));
  }
  const out=[];
  for(const c of list){
    const now=nameScore(q,c.name), old=c.old_name?nameScore(q,c.old_name)-.02:0;
    const score=Math.max(now,old);
    if(score<=0) continue;
    const text=(old>now?c.old_name:c.name).toLowerCase();
    const typed=query.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w&&!SUFFIX.has(w));
    const literal=typed.every(w=>text.includes(w));
    out.push({c,score,why:old>now?'old name':literal?'name':'similar spelling'});
  }
  out.sort((a,b)=>b.score-a.score||(b.c.status==='Active')-(a.c.status==='Active')||a.c.name.localeCompare(b.c.name));
  // Hide weak guesses when there is a clearly better answer.
  return out.length?out.filter(r=>r.score>=Math.min(out[0].score-.35,.6)):out;
}
function parseCSV(text){
  const rows=[[]]; let f='',quoted=false;
  text=text.replace(/^\uFEFF/,'').replace(/\r/g,'').trimEnd()+'\n';
  for(let i=0;i<text.length;i++){
    const ch=text[i];
    if(quoted){ if(ch!=='"') f+=ch; else if(text[i+1]==='"'){f+='"';i++;} else quoted=false; }
    else if(ch==='"') quoted=true;
    else if(ch===','){rows.at(-1).push(f);f='';}
    else if(ch==='\n'){rows.at(-1).push(f);f='';rows.push([]);}
    else f+=ch;
  }
  rows.pop(); const head=rows.shift();
  return rows.map(r=>Object.fromEntries(head.map((h,i)=>[h,r[i]||''])));
}
if(typeof module!=='undefined') module.exports={search,parseCSV};
