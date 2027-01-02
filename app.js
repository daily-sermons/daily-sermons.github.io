{
// An update can arrive while the page is opening, which would join an old page to this newer script.
// The page carries the same version; when they differ, open once more so that both are new.
const V="2027-01-02-17";let again=false;
if(document.documentElement.dataset.v!==V){try{again=sessionStorage.getItem("again")!==V;sessionStorage.setItem("again",V)}catch(e){}}
if(again){location.reload();throw new Error("opening the new version")}
const DAN=["61-0730M","61-0730E","61-0806"],AGES=["60-1204M","60-1204E","60-1205","60-1206","60-1207","60-1208","60-1209","60-1210","60-1211E"],SEALS=["63-0317M","63-0317E","63-0318","63-0319","63-0320","63-0321","63-0322","63-0323","63-0324M","63-0324E"];
const REV=["60-1231","61-0101","61-0108","61-0611","61-0618"],HEB=["57-0821","57-0825M","57-0825E","57-0828","57-0901M","57-0901E","57-0908M","57-0908E","57-0915M","57-0915E","57-0922E","57-0925","57-1002","57-1006"];
const SETS={"The Seven Church Ages":AGES,"Revelation, Chapters Four and Five":REV,"Daniel's Seventy Weeks":DAN,"The Seven Seals":SEALS,"The Book of Hebrews":HEB};
// day 1 of every plan is the start date each person chooses; a plan moved forward or started again keeps its own
const base=()=>get("_plan").start||day(),start=id=>(PLANS[id]?get(id).start:get("_plan").sstart)||base(),dateOf=(n,f=start())=>{const[y,m,d]=f.split("-");return new Date(y,m-1,+d+n-1,12)};
const dayNo=id=>{const[y,m,d]=start(id).split("-"),t=new Date();return Math.round((Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())-Date.UTC(y,m-1,d))/864e5)+1};
const short=(n,id)=>dateOf(n,start(id)).toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short",year:"numeric"});
const PLANS={_nt:{name:"New Testament in 1 month",r:[]},_bible:{name:"Whole Bible in 6 months",r:[]}};let rp="";
const shown=id=>get("_plan").show?.[id]!==false,BOOK={_nt:"New Testament",_bible:"Bible"};
const firstGap=id=>{const T=get(id).ticks||{};return rd(id).findIndex((_,i)=>!T[i+1])+1},ended=id=>Object.values(get(id).ticks||{}).sort().pop()||"";
// Bible Gateway's short names, for its King James audio pages
const CODE={"Genesis":"Gen","Exodus":"Exod","Leviticus":"Lev","Numbers":"Num","Deuteronomy":"Deut","Joshua":"Josh","Judges":"Judg","Ruth":"Ruth","1 Samuel":"1Sam","2 Samuel":"2Sam","1 Kings":"1Kgs","2 Kings":"2Kgs","1 Chronicles":"1Chr","2 Chronicles":"2Chr","Ezra":"Ezra","Nehemiah":"Neh","Esther":"Esth","Job":"Job","Psalms":"Ps","Proverbs":"Prov","Ecclesiastes":"Eccl","Song of Solomon":"Song","Isaiah":"Isa","Jeremiah":"Jer","Lamentations":"Lam","Ezekiel":"Ezek","Daniel":"Dan","Hosea":"Hos","Joel":"Joel","Amos":"Amos","Obadiah":"Obad","Jonah":"Jonah","Micah":"Mic","Nahum":"Nah","Habakkuk":"Hab","Zephaniah":"Zeph","Haggai":"Hag","Zechariah":"Zech","Malachi":"Mal","Matthew":"Matt","Mark":"Mark","Luke":"Luke","John":"John","Acts":"Acts","Romans":"Rom","1 Corinthians":"1Cor","2 Corinthians":"2Cor","Galatians":"Gal","Ephesians":"Eph","Philippians":"Phil","Colossians":"Col","1 Thessalonians":"1Thess","2 Thessalonians":"2Thess","1 Timothy":"1Tim","2 Timothy":"2Tim","Titus":"Titus","Philemon":"Phlm","Hebrews":"Heb","James":"Jas","1 Peter":"1Pet","2 Peter":"2Pet","1 John":"1John","2 John":"2John","3 John":"3John","Jude":"Jude","Revelation":"Rev"};
const chapters=r=>r.split("; ").flatMap(p=>{const m=p.match(/^(.+) (\d+)(?:–(\d+))?$/);return Array.from({length:(m[3]||m[2])-m[2]+1},(_,i)=>({n:m[1],c:+m[2]+i}))});
// Each Bible plan can be read at another pace. A pace keeps the chapters read before it was chosen ("had", as
// ranges of chapter numbers) and shares out the rest, so changing it never loses a chapter.
const PACE={_nt:{m1:31,m2:61,m3:91,m6:182},_bible:{m3:91,m6:182,y1:365,y2:730}},USUAL={_nt:"m1",_bible:"m6"},SPAN={m1:"1 month",m2:"2 months",m3:"3 months",m6:"6 months",y1:"1 year",y2:"2 years"},memo={};
const whole=id=>memo[id]??=PLANS[id].r.flatMap(chapters),pace=id=>get(id).pace||null,grp=id=>get(id).grp||null,own=id=>pace(id)?.k=="own"&&!grp(id);
const unpack=h=>{const o=new Set();for(const p of(h||"").split(",").filter(Boolean)){const[a,z=a]=p.split("-").map(Number);for(let i=a;i<=z;i++)o.add(i)}return o};
const pack=S=>{const a=[...S].sort((x,y)=>x-y),o=[];for(const i of a){const l=o[o.length-1];l&&l[1]==i-1?l[1]=i:o.push([i,i])}return o.map(([x,y])=>x==y?x:x+"-"+y).join(",")};
const named=C=>{const o=[];for(const{n,c}of C){const l=o[o.length-1];l&&l[0]==n&&l[2]==c-1?l[2]=c:o.push([n,c,c])}return o.map(([n,a,z])=>n+" "+a+(z>a?"–"+z:"")).join("; ")};
function share(id,P){const had=unpack(P.had),left=whole(id).map((_,i)=>i).filter(i=>!had.has(i)),L=left.length,D=P.k=="own"?Math.ceil(L/P.n):Math.min(L,PACE[id][P.k]);
 return Array.from({length:D},(_,i)=>P.k=="own"?left.slice(i*P.n,(i+1)*P.n):left.slice(Math.floor(i*L/D),Math.floor((i+1)*L/D)))}
const split=(id,P)=>{let at=0;return P?share(id,P):PLANS[id].r.map(x=>chapters(x).map(()=>at++))};
// the chapter numbers of each day, and the same days in words
function days(id){const P=pace(id),key=id+"|"+(P?[P.k,P.n,P.had]:"");if(!whole(id).length)return[];if(memo["d"+id]?.key!==key)memo["d"+id]={key,v:split(id,P)};return memo["d"+id].v}
function rd(id){const P=pace(id);if(!P)return PLANS[id].r;const d=days(id),m=memo["d"+id];return m.w??=d.map(x=>named(x.map(i=>whole(id)[i])))}
const readSet=id=>{const o=unpack(pace(id)?.had),T=get(id).ticks||{};days(id).forEach((x,i)=>T[i+1]&&x.forEach(c=>o.add(c)));return o};
const nm=(id,P=pace(id))=>{const b=id=="_nt"?"New Testament":"Whole Bible";return P?.k=="own"?`${b}, ${P.n} ${P.n==1?"chapter":"chapters"} a day`:`${b} in ${SPAN[P?.k||USUAL[id]]}`};
const far=id=>{const T=get(id).ticks||{},R=rd(id);return pace(id)?`${readSet(id).size} of ${whole(id).length} chapters`:`${R.filter((_,i)=>T[i+1]).length} of ${R.length} days`};
const MINE="Added by me",RE=/^\s*(\d\d-\d{4}[A-Za-z]?)[\s|,:;.\u2013-]+(.+?)\s*$/;
const parse=(txt,g)=>txt.split("\n").map(l=>l.match(RE)).filter(Boolean).map(m=>({id:m[1].toUpperCase(),t:m[2].slice(0,200),g}));
let BASE=[];const opened=new Set();
const $=i=>document.getElementById(i),esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const day=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const ago=n=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-n);return d};
const nice=id=>{const m=id.match(/^(\d\d)-(\d\d)(\d\d)(\w?)/),d=new Date(1900+ +m[1],m[2]-1,+m[3]);
 if(d.getMonth()!=m[2]-1)return id;
 return d.toLocaleDateString(undefined,{day:"numeric",month:"long",year:"numeric"})+({M:", morning",E:", evening",A:", afternoon",B:", breakfast"}[m[4]]||"")};
const fmt=s=>{const[y,m,d]=s.split("-");return new Date(y,m-1,d).toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"})};
let my=new Map(),ready=false,col=null,cur=null,timer=null,dirty=new Set();
let pl=false,LAST=0;const FLD=["gist","pts","scr","learn","notes"],draft={},wrote=d=>FLD.some(k=>k!="notes"&&d[k]?.trim());
const chain={},busy={};
const get=id=>my.get(id)||{};
const all=()=>[...BASE,...[...my].filter(([id,d])=>d.title&&!BASE.some(b=>b.id===id)).map(([id,d])=>({id,t:d.title,g:MINE})).sort((a,b)=>a.id<b.id?-1:1)];
const say=t=>{$("msg").textContent=t;$("msg").hidden=!t};
const why=e=>e?.code==="quota_exceeded"?"This device has no space left, so that was not saved.":"That did not save. Please try again.";

function save(id,patch){
 if(!ready)return Promise.resolve(false);
 const old=get(id),had=my.has(id);my.set(id,{...old,...patch});busy[id]=(busy[id]||0)+1;draw();
 const p=(chain[id]||Promise.resolve()).then(async()=>{
  const ref=col.doc(id);
  try{had?await ref.update(patch):await ref.set(patch);say("");return true}
  catch(e){const back={...get(id)};for(const k in patch){if(k in old)back[k]=old[k];else delete back[k]}
   if(!had&&!Object.keys(back).length)my.delete(id);else my.set(id,back);say(why(e));return false}
  finally{busy[id]--;draw()}});
 chain[id]=p;return p}
const tick=id=>save(id,{done:get(id).done?"":day()});
function nextUp(L){const x=get("_plan").next,i=Math.max(0,L.findIndex(s=>s.id===x)),un=s=>!get(s.id).done;
 if(plan().k=="pdf")return L.find(s=>s.id===x&&un(s))||L.find(un);
 return[...L.slice(i),...L.slice(0,i)].find(un)}
const hm=m=>m<60?m+" min":Math.floor(m/60)+" h"+(m%60?" "+m%60+" min":"");
// minutes heard per day: saved places, plus the rest of a sermon on the day it was ticked
function heard(L){const H={};for(const s of L){const d=get(s.id);for(const k in d.log||{})if(d.log[k]>0)H[k]=(H[k]||0)+d.log[k];if(d.done)H[d.done]=(H[d.done]||0)+Math.max(0,(s.m||0)-(d.at||0))}return H}
const plan=()=>{const x=get("_plan");return{k:["pdf","day","week","min"].includes(x.k)?x.k:"pdf",n:x.n>0?x.n:1,from:x.from||""}};
function finish(P,L){const left=L.filter(s=>!get(s.id).done);if(P.k=="pdf"){const n=left.filter(s=>s.d).length;return n?{left:n,d:dateOf(LAST,P.start||start())}:null};const q=P.k=="min"?left.reduce((a,s)=>a+Math.max(0,(s.m||0)-(get(s.id).at||0)),0)/P.n:left.length/(P.k=="day"?P.n:P.n/7);return left.length?{left:left.length,d:ago(-Math.max(0,Math.ceil(q)-1))}:null}
function week(L,H){const P=plan(),dow=(new Date().getDay()+6)%7;
 if(P.k=="pdf"){const n=dayNo(),a=n-dow,since=day(ago(dow)),w=L.filter(s=>s.d>=a&&s.d<a+7&&!(get(s.id).done<since&&get(s.id).done));return{P,goal:w.length,got:L.filter(s=>get(s.id).done>=since&&get(s.id).done<=day()).length,due:0,more:6-dow,late:L.filter(s=>s.d<n&&!get(s.id).done).length}}
 let i=dow;if(P.from&&P.from>day(ago(dow))&&P.from<=day())while(day(ago(i))<P.from)i--;
 const days=i+7-dow,rate=P.k=="week"?P.n/7:P.n,goal=Math.max(1,Math.ceil(rate*days-1e-9)),due=Math.min(goal,Math.floor(rate*i+1e-9));let got=0;
 for(let j=0;j<=i;j++){const k=day(ago(j));got+=P.k=="min"?H[k]||0:L.filter(s=>get(s.id).done===k).length}
 return{P,goal,due:P.from?due:0,got,more:6-dow,short:days<7}}
const meta=s=>[s.d?"Day "+s.d:"",s.p,s.m?s.m+" min":""].filter(Boolean).join(" · ");

// a verse for the youths each day, in order from 1 January 2027; the same one for everybody
const since=s=>{const[y,m,d]=s.split("-");return Math.round((Date.UTC(y,m-1,d)-Date.UTC(2027,0,1))/864e5)};
let VERSES=[];function verse(){const n=since(day());
 // the painting and the Bible photo take turns
 $("art").classList.toggle("turn",n%2==0);if(!VERSES.length)return;const v=VERSES[(n%VERSES.length+VERSES.length)%VERSES.length];
 if($("vr").textContent!==v[1]){$("vt").textContent=v[0];$("vr").textContent=v[1]}$("vt").classList.toggle("long",v[0].length>190)}
verse();
const listen=s=>"https://branham.org/en/messagestream/ENG="+s.id;
function draw(){
 verse();
 const L=all();if(!L.length)return;const D=L.filter(s=>get(s.id).done),n=nextUp(L),td=day(),today=D.filter(s=>get(s.id).done===td).length,p=D.length/L.length;
 const at=n&&get(n.id).at||0,dn=dayNo();
 const label=at?`Carry on from ${hm(at)}`:!n?"":!n.d?"Next sermon":n.d==dn?(x=>x.length>1?`Today's sermons, ${x.filter(s=>get(s.id).done).length+1} of ${x.length}`:"Today's sermon")(L.filter(s=>s.d==n.d)):n.d>dn?(dn<1?"Your plan has not started yet. ":today?"Today's listening is done. ":"You are ahead. ")+"Next, for "+short(n.d):"Next to hear, planned for "+short(n.d);
 const had=document.activeElement?.dataset?.b,line=(s,id="")=>{const d=get(s.id);return `<div class="s ${d.done?"done":""}"><button class="ck" ${id} data-b="k${s.id}" data-tick="${s.id}" role="checkbox" aria-checked="${!!d.done}" aria-label="Listened: ${esc(s.t)}" ${ready?"":"disabled"}><i>${d.done?"✓":""}</i></button><button class="op" data-b="p${s.id}" data-open="${s.id}"><span ${id&&'id="tt"'}>${esc(s.t)}</span><small>${esc([s.p,s.m?hm(s.m):"",wrote(d)?"Summary written":""].filter(Boolean).join(" · "))}</small>${id&&at&&s.m?`<u class="meter"><i style="width:${Math.min(100,at/s.m*100)}%"></i></u>`:""}</button></div>`};
 $("sd").innerHTML=D.filter(s=>get(s.id).done===td).map(s=>line(s)).join("")+(n?`<p class="lab" id="tl">${esc(label)}</p>`+line(n,'id="tick"'):`<p class="lab" id="tl">You have heard every sermon.</p>`);
 if(had)[...document.querySelectorAll("#sd [data-b]")].find(e=>e.dataset.b===had)?.focus({preventScroll:true});
 // after today's listening, the summary button goes to the sermon just heard
 const w=at||!today||n&&n.d==dn?n:D.filter(s=>get(s.id).done===td).pop();
 $("topen").hidden=!w;$("topen").dataset.id=w?.id||"";$("tlisten").hidden=!n||!!n.x||n.g===MINE;if(n)$("tlisten").href=listen(n);
 $("tdate").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long"});const same=Object.keys(PLANS).every(id=>!shown(id)||start(id)===start());$("tday").textContent=same&&dn>0?"Day "+dn:"";
 $("carry").hidden=!ready||!behind().some(x=>x.days>1);
 const H=heard(L),set=new Set([...D.map(s=>get(s.id).done),...Object.keys(H).filter(k=>H[k]>0)]);let k=0,i=set.has(td)?0:1;while(set.has(day(ago(i)))){k++;i++}
 $("f1").textContent=ready?D.length:"–";$("f1l").textContent=`of ${L.length} listened`;$("f2").textContent=ready?k:"–";$("f3").textContent=ready?L.filter(s=>wrote(get(s.id))).length:"–";
 $("days").innerHTML=[...Array(14)].map((_,j)=>{const d=ago(13-j),on=set.has(day(d));return `<div class="${on?"on":""}${j==13?" now":""}" title="${on?"Listened":"Nothing saved"}"><i></i>${d.toLocaleDateString(undefined,{weekday:"short"})}<br>${d.getDate()}</div>`}).join("");
 drawB();also();drawG();
 const G=[...new Set(L.map(s=>s.g))];
 $("bars").innerHTML=G.map(g=>{const x=L.filter(s=>s.g===g),c=x.filter(s=>get(s.id).done).length;return `<div><p><span>${esc(g)}</span><b>${c} of ${x.length}</b></p><u class="meter"><i style="width:${c/x.length*100}%"></i></u></div>`}).join("");
 const q=$("q").value.trim().toLowerCase(),f=$("f").value;
 const V=L.filter(s=>{const d=get(s.id);return(f=="all"||(f=="todo"&&!d.done)||(f=="done"&&d.done)||(f=="sum"&&wrote(d))||(f=="fav"&&d.fav))&&(!q||(s.id+" "+s.t+" "+nice(s.id)+" "+(s.p||"")+" "+FLD.map(k=>d[k]||"").join(" ")).toLowerCase().includes(q))});
 const act=document.activeElement?.dataset?.k,hunt=q||f!="all";let room=200;
 const item=s=>{const d=get(s.id);return `<div class="s ${d.done?"done":""}"><button class="ck" data-k="c${s.id}" data-tick="${s.id}" role="checkbox" aria-checked="${!!d.done}" aria-label="Listened: ${esc(s.t)}" ${ready?"":"disabled"}><i>${d.done?"✓":""}</i></button><button class="op" data-k="o${s.id}" data-open="${s.id}">${esc(s.t)}<small>${esc(s.id)} · ${d.done?"Listened "+esc(fmt(d.done)):esc([nice(s.id),meta(s)].filter(Boolean).join(" · "))+(d.at?" · Stopped at "+hm(d.at):"")}${wrote(d)?" · Summary":""}${d.notes?" · Notes":""}${d.fav?" · Favourite":""}</small></button></div>`};
 $("list").innerHTML=G.map(g=>{const x=V.filter(s=>s.g===g);if(!x.length)return"";const o=q?room>0:opened.has(g),y=o?x.slice(0,q?room:x.length):[];if(q)room-=y.length;
  return `<button class="grp" data-k="g${esc(g)}" data-g="${esc(g)}" aria-expanded="${o}"><span>${esc(g)}</span><span>${hunt?x.length+" found":x.filter(s=>get(s.id).done).length+" of "+x.length} ${o?"−":"+"}</span></button>`+y.map(item).join("")+(o&&y.length<x.length?`<p class="hint">Type more to narrow this down.</p>`:"")}).join("")||`<p style="padding:24px 0">No sermons match. Clear the search or choose All sermons.</p>`;
 const W=week(L,H),unit=W.P.k=="min"?"minutes":"sermons",F=finish(W.P,L),go=Math.max(0,W.goal-W.got),num=x=>x+" "+(x==1?unit.slice(0,-1):unit);
 $("pi").style.width=(ready&&W.goal?Math.min(100,W.got/W.goal*100):0)+"%";$("pu").setAttribute("aria-label",`${W.got} of ${W.goal} ${unit}`);
 $("pg").textContent=ready?`${W.got} of ${num(W.goal)}. `+(!go?"Week's goal reached.":!W.P.from?"":W.got>=W.due?"You are on track.":`${num(go)} to go, with ${W.more?W.more+1+" days":"today"} left.`):"";
 $("pedit").textContent="Change my plans";const pdf=W.P.k=="pdf";
 if(pdf)$("pg").textContent=ready&&dayNo()<1?`Your plan starts on ${short(1)}.`:ready?(W.goal?`${W.got} of ${num(W.goal)}. `:"")+(W.late?`${num(W.late)} from earlier days still to hear.`:go?"You are on track.":"Well done, this week is complete."):"";
 $("ps").textContent=F&&pdf?(W.late?"Catch up when you can; the app keeps them in order for you. ":"")+`Your sermon plan runs to ${short(LAST)}. ${F.left} still to hear.`:F?`${W.got<W.due&&go?"Missed days are fine: every Monday starts fresh. ":W.short?"Your first week is shorter because you started part way through it. ":""}At ${W.P.n} ${W.P.k=="min"?"minutes a day":(W.P.n==1?"sermon":"sermons")+" a "+W.P.k}, you would finish the ${F.left} still to hear around ${F.d.toLocaleDateString(undefined,{month:"long",year:"numeric"})}.`:"You have heard every sermon in your list.";
 if(act)[...document.querySelectorAll("[data-k]")].find(e=>e.dataset.k===act)?.focus({preventScroll:true});
 if(cur)head();note();
}
// Read and Listen, for one day's reading
const both=(id,d,r,b)=>`<span class="do"><a target="_blank" rel="noopener" aria-label="Read ${esc(r)}" href="https://www.biblegateway.com/passage/?search=${encodeURIComponent(r.replace(/–/g,"-"))}&version=KJV">Read</a><button data-b="${b}" data-aud="${id}" data-d="${d}" aria-label="Listen to ${esc(r)}">Listen</button></span>`;
function drawB(){const act=document.activeElement?.dataset?.b;
 $("rd").innerHTML=Object.entries(PLANS).filter(([id])=>shown(id)).map(([id])=>{const R=rd(id),N=R.length,T=get(id).ticks||{},first=firstGap(id),n=dayNo(id);if(!N)return"";
  if(!first){const x=(get(id).fin||[]).length+1;return `<div class="fin"><h3>Well done!</h3><p>You have read the whole ${BOOK[id]}${x>1?` ${x} times`:""}. Finished on ${esc(fmt(ended(id)))}.</p><div class="row"><button class="go" data-b="${id}again" data-fin="again" data-p="${id}">Read it again</button>${id=="_nt"&&!shown("_bible")?`<button data-b="ntb" data-fin="bible" data-p="_bible">Start the whole Bible</button>`:""}<button data-b="${id}hide" data-fin="hide" data-p="${id}">Hide this plan</button><button data-b="${id}all" data-all="${id}">See all days</button></div></div>`}
  // at their own pace nobody is late: today's part stays until tomorrow, then comes the next one not ticked
  const now=own(id)?R.findLastIndex?.((_,i)=>T[i+1]===day())+1||0:0,k=own(id)?now||first:n>=1&&n<=N?n:first||N,late=own(id)?0:R.filter((_,i)=>i+1<k&&!T[i+1]).length;
  return `<div class="s ${T[k]?"done":""}"><button class="ck" data-b="${id}T${k}" data-p="${id}" data-d="${k}" role="checkbox" aria-checked="${!!T[k]}" aria-label="Read: ${esc(R[k-1])}" ${ready?"":"disabled"}><i>${T[k]?"✓":""}</i></button><button class="op" data-b="${id}all" data-all="${id}">${esc(R[k-1])}<small>${esc(nm(id))}${grp(id)?" · with "+esc(grp(id).n):""} · ${far(id)}${n<1?" · starts "+short(1,id):""}</small></button>${both(id,k,R[k-1],id+"aud")}</div>`+
  (late?`<button class="late" data-b="${id}late" data-all="${id}">${late} earlier ${late==1?"day":"days"} not ticked. Catch up</button>`:now?`<button class="late" data-b="${id}late" data-all="${id}">Want to read more today? See the next part</button>`:"")}).join("");
 if(rp){const n=dayNo(rp),R=rd(rp),T=get(rp).ticks||{},had=unpack(pace(rp)?.had).size;$("rt").textContent=nm(rp);$("rs").textContent=far(rp)+" read"+(had?`, ${had} of them before you changed the plan`:"");
  $("rl").innerHTML=R.map((x,i)=>`<div class="s ${T[i+1]?"done":""}"><button class="op" role="checkbox" aria-checked="${!!T[i+1]}" data-b="l${i+1}" data-p="${rp}" data-d="${i+1}" style="display:flex;gap:14px;align-items:center" ${ready?"":"disabled"}><span class="ck" style="flex:none"><i>${T[i+1]?"✓":""}</i></span><span>${esc(x)}<small>${own(rp)?"Part "+(i+1):`Day ${i+1} · ${short(i+1,rp)}${i+1==n?" · Today":""}`}</small></span></button>${both(rp,i+1,x,"h"+(i+1))}</div>`).join("")}
 if(act)[...document.querySelectorAll("[data-b]")].find(e=>e.dataset.b===act)?.focus({preventScroll:true})}
const bclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.all){rp=b.dataset.all;drawB();$("rdl").showModal();$("rl").children[Math.max(0,firstGap(rp)-1)]?.scrollIntoView({block:"center"});return}
 if(b.dataset.aud){hear(b.dataset.aud,+b.dataset.d);return}
 if(b.dataset.fin){after(b.dataset.fin,b.dataset.p);return}
 const{p,d}=b.dataset,T=get(p).ticks||{};save(p,{ticks:{...T,[d]:T[d]?"":day()}})};
// Bible audio: public domain LibriVox recordings, played from archive.org. Some files hold several chapters;
// audio.json has an estimated start for each, so a chapter begins a little early and ends a little late.
let AUD={},au=null,pq=null,want=null,errs=0;const A=$("player"),clock=t=>{t=Math.max(0,Math.round(t||0));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};
function queue(r){const q=[];for(const{n,c}of chapters(r)){const[item,F]=AUD[n]||[];if(!F)return[];const f=F.find(x=>c>=x[1]&&c<x[1]+x[3].length),i=c-f[1],l=q[q.length-1],end=i+1<f[3].length?f[3][i+1]+45:f[2];
  if(l&&l.file===f[0]){l.ch.push({n,c,t:f[3][i]});l.to=end;l.last=i+1==f[3].length}else q.push({file:f[0],src:`https://archive.org/download/${item}/${f[0]}`,from:Math.max(0,f[3][i]-30),to:end,last:i+1==f[3].length,ch:[{n,c,t:Math.max(0,f[3][i]-30)}]})}return q}
const keep=()=>{try{return JSON.parse(localStorage.getItem("listen-"+au.id))||{}}catch(e){return{}}},same=()=>pq&&au&&pq.id===au.id&&pq.key===au.key;
const nowCh=()=>{const s=pq.q[pq.i],t=want??A.currentTime;return s.ch.findLast?s.ch.findLast(c=>t>=c.t)||s.ch[0]:[...s.ch].reverse().find(c=>t>=c.t)||s.ch[0]};
function hear(id,d){const r=rd(id)[d-1];au={id,d,r,key:start(id)+"|"+d+(pace(id)?"|"+r:""),q:queue(r)};$("aue").textContent="";
 if(!same()&&!(pq&&!A.paused)){const k=keep();pq={...au,i:0};want=au.q[0]?.from??0;if(k.key===au.key&&au.q[k.i]){pq.i=k.i;want=k.t}pq.fresh=true}
 drawA();$("audl").showModal()}
function load(i,t){pq.i=i;pq.fresh=false;pq.over=false;want=t;const s=pq.q[i];if(A.dataset.src!==s.src||A.error){A.dataset.src=s.src;A.src=s.src}else if(A.readyState>0){A.currentTime=want;want=null}
 A.playbackRate=+$("aur").value||1;$("aue").textContent="";A.play().catch(e=>{if(e.name=="NotAllowedError")drawP()});drawP()}
function toggle(){if(!pq)return;if(!same()&&$("audl").open){pq={...au,i:0};load(0,au.q[0].from);drawA();return}
 if(pq.over){load(0,pq.q[0].from);return}if(pq.fresh||A.error){load(pq.i,want??pq.q[pq.i].from);return}A.paused?A.play().catch(()=>{}):A.pause()}
const skip=n=>{if(!pq)return;if(pq.fresh||want!=null)want=Math.max(0,(want??0)+n);else A.currentTime=Math.max(0,Math.min((A.duration||1e6)-1,A.currentTime+n));drawP()};
function next(){if(pq.i+1<pq.q.length)load(pq.i+1,pq.q[pq.i+1].from);else{A.pause();pq.over=true;remember(true);drawP()}}
function remember(end){if(!pq||pq.fresh&&!end)return;try{localStorage.setItem("listen-"+pq.id,JSON.stringify(end?{}:{key:pq.key,i:pq.i,t:Math.floor(want??A.currentTime)}))}catch(e){}}
function drawA(){const on=!!get(au.id).ticks?.[au.d];$("aut").textContent=au.r;const m=Math.round(au.q.reduce((a,s)=>a+s.to-s.from,0)/60);$("aus").textContent=m?`King James Version, about ${m} min`:"";
 $("aul").innerHTML=au.q.flatMap((s,i)=>s.ch.map((c,j)=>`<button class="ch" data-i="${i}" data-t="${c.t}" data-c="${esc(c.n)} ${c.c}"><span>${esc(c.n)} ${c.c}</span><small></small></button>`)).join("")||"<p>The audio list did not load. Close the app and open it again.</p>";
 $("aud").textContent=on?"Undo tick":"Tick this reading";$("aud").disabled=!ready;drawP()}
function drawP(){if(!pq||!pq.q.length){$("mini").hidden=true;return}const s=pq.q[pq.i],c=nowCh(),t=want??A.currentTime,going=!A.paused&&!pq.over,wait=going&&A.readyState<3,name=c.n+" "+c.c,mine=same();
 const P=going&&mine?"Pause":"Play";$("aup").textContent=P;
 $("aun").textContent=!mine?`${name} is playing from another reading`:pq.over?"You have reached the end of this reading.":wait?`Loading ${name}…`:name;
 $("auk").disabled=!mine||pq.over;if(document.activeElement!==$("auk")||going){$("auk").min=Math.floor(s.from);$("auk").max=Math.ceil(s.to);$("auk").value=t}$("auc").textContent=mine?clock(t-s.from)+" of "+clock(s.to-s.from):"";
 if(au&&$("audl").open)for(const b of $("aul").children)if(b.dataset.c){const me=mine&&!pq.over&&b.dataset.c===name;b.setAttribute("aria-current",me);b.lastElementChild.textContent=me?(going?"Playing":"Here"):""}
 $("mini").hidden=pq.fresh||pq.over;$("minit").textContent=name;$("minip").textContent=going?"Pause":"Play";
 if("mediaSession"in navigator&&!pq.fresh){if(pq.shown!==name){pq.shown=name;navigator.mediaSession.metadata=new MediaMetadata({title:name,artist:"King James Version",album:"Daily Sermon Listener",artwork:[{src:"icons/icon-512.png",sizes:"512x512",type:"image/png"}]})}navigator.mediaSession.playbackState=going?"playing":"paused"}}
A.onloadedmetadata=()=>{if(want!=null){A.currentTime=want;want=null}A.playbackRate=+$("aur").value||1};
let kept=0;A.ontimeupdate=()=>{if(!pq||pq.fresh||pq.over||want!=null)return;const s=pq.q[pq.i];if(!s.last&&A.currentTime>=s.to){next();return}if(Math.abs(A.currentTime-kept)>4){kept=A.currentTime;remember()}drawP()};
A.onended=()=>{if(pq&&!pq.over)next()};A.onplay=A.onplaying=A.onwaiting=()=>{errs=0;drawP()};A.onpause=()=>{if(!pq?.over)remember();drawP()};
A.onerror=()=>{if(!pq||pq.fresh)return;want=want??A.currentTime;const c=nowCh();$("aue").innerHTML=`${navigator.onLine?"This chapter did not play.":"You are not connected to the internet."} Tap Play to try again, or <a target="_blank" rel="noopener" href="https://www.biblegateway.com/audio/mclean/kjv/${CODE[c.n]}.${c.c}">listen on Bible Gateway</a>.`;
 // keep the place: the next Play loads the same spot again
 pq.fresh=true;drawP();if(!$("audl").open)$("mini").hidden=false};
$("aup").onclick=toggle;$("minip").onclick=()=>{if(pq.fresh)load(pq.i,want??pq.q[pq.i].from);else A.paused?A.play().catch(()=>{}):A.pause()};$("minit").onclick=()=>{au={...pq};drawA();$("audl").showModal()};
$("minix").onclick=()=>{A.pause();remember();pq.fresh=true;want=A.currentTime;$("mini").hidden=true};
$("aub").onclick=()=>skip(-15);$("auf").onclick=()=>skip(30);$("auk").oninput=e=>{if(!same())return;const v=+e.target.value;if(pq.fresh||want!=null)want=v;else A.currentTime=v;drawP()};
$("aur").onchange=()=>{A.playbackRate=+$("aur").value};
$("aul").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(!same())pq={...au,i:0};load(+b.dataset.i,+b.dataset.t)};
if("mediaSession"in navigator)for(const[k,f]of[["play",()=>A.play().catch(()=>{})],["pause",()=>A.pause()],["seekbackward",()=>skip(-15)],["seekforward",()=>skip(30)],["nexttrack",()=>pq&&next()]])try{navigator.mediaSession.setActionHandler(k,f)}catch(e){}
addEventListener("pagehide",()=>remember());
$("aud").onclick=()=>{const{id,d}=au,T=get(id).ticks||{},was=T[d];save(id,{ticks:{...T,[d]:was?"":day()}});was?drawA():$("audl").close()};$("aux").onclick=()=>$("audl").close();
// a change that can be taken back from the bar for a short while
let back=null,backT;const offer=(t,f)=>{back={t,f};clearTimeout(backT);backT=setTimeout(()=>{back=null;note()},30000);note();scrollTo(0,0)};
async function after(what,id){if(!ready)return;const P=get("_plan"),show={_nt:shown("_nt"),_bible:shown("_bible")};
 if(what=="hide"){if(await save("_plan",{show:{...show,[id]:false}}))offer(`${BOOK[id]} plan hidden. You can bring it back under More.`,()=>save("_plan",{show}));return}
 if(what=="bible"){const o=get(id).start||"";if(!readSet(id).size&&!await save(id,{start:day()}))return;
  if(await save("_plan",{show:{...show,[id]:true}}))offer("Whole Bible plan started.",async()=>{await save("_plan",{show});save(id,{start:o})});return}
 const{ticks,start:s="",fin=[],pace:pc=null,grp:gr=null,solo=null}=get(id),e=ended(id),now=e!==day();
 if(await save(id,{ticks:Object.fromEntries(Object.keys(ticks).map(k=>[k,""])),start:now?day():day(ago(-1)),fin:[...fin,e],pace:pc&&pc.k!=USUAL[id]?{...pc,had:""}:null,grp:null,solo:null}))offer(`${BOOK[id]} starts again ${now?"today":"tomorrow"}.`,()=>save(id,{ticks,start:s,fin,pace:pc,grp:gr,solo}))}
// plans with unticked earlier days; moving one makes its first unticked day fall on today
function behind(){const o=[];for(const id in PLANS){const f=firstGap(id),N=rd(id).length;if(N&&shown(id)&&!own(id)&&!grp(id)&&f&&dayNo(id)>f)o.push({id,name:nm(id),f,N})}
 if(plan().k=="pdf"&&!grp("_plan")){const f=Math.min(...BASE.filter(s=>s.d&&!get(s.id).done).map(s=>s.d));if(f<dayNo())o.push({id:"_plan",name:"Sermon plan",f,N:LAST})}
 return o.map(x=>({...x,days:dayNo(x.id)-x.f,to:day(ago(x.f-1)),end:day(ago(x.f-x.N))}))}
$("carry").onclick=()=>{$("cl").innerHTML=behind().map(x=>`<label class="check"><input type="checkbox" checked data-c="${x.id}"><span>${esc(x.name)}<small>${x.days} ${x.days==1?"day":"days"} behind. Would now finish on ${esc(fmt(x.end))}.</small></span></label>`).join("");$("ce").textContent="";$("cdl").showModal()};
$("cx").onclick=()=>$("cdl").close();
$("cgo").onclick=async()=>{const on=new Set([...document.querySelectorAll("[data-c]:checked")].map(e=>e.dataset.c)),X=behind().filter(x=>on.has(x.id));if(!X.length){$("ce").textContent="Choose at least one plan.";return}
 const key=x=>x.id=="_plan"?"sstart":"start",old=[];$("cgo").disabled=true;
 for(const x of X){const o=get(x.id)[key(x)]||"";if(!await save(x.id,{[key(x)]:x.to})){$("ce").textContent="Not saved. Try again.";break}old.push([x.id,key(x),o])}
 $("cgo").disabled=false;if(old.length<X.length)return;$("cdl").close();offer("Your plans now carry on from today. Your ticks are all still here.",async()=>{for(const[id,k,v]of old)await save(id,{[k]:v})})};
function head(){const s=all().find(x=>x.id===cur);if(!s)return;const d=get(cur);
 $("dt").textContent=s.t;$("dd").textContent=[s.id,nice(s.id),meta(s)].filter(Boolean).join(" · ");
 $("lk").hidden=s.g===MINE;if(s.g!==MINE){$("la").hidden=!!s.x;$("la").href=listen(s);$("lp").href="https://s3.amazonaws.com/download.branham.org/pdf/ENG/"+encodeURIComponent(s.f||s.id+" "+s.t+" VGR.pdf")}
 $("dplace").hidden=!!d.done;$("psv").disabled=!ready;if(!pl){$("ph").value=d.at?Math.floor(d.at/60):"";$("pm").value=d.at?d.at%60:""}
 $("dtick").textContent=d.done?"Undo tick":"Tick as listened";$("dfav").textContent=d.fav?"Remove from favourites":"Add to favourites";$("dfav").setAttribute("aria-pressed",!!d.fav);$("dfav").disabled=$("dtick").disabled=$("dnext").disabled=$("ddel").disabled=!ready;for(const k of FLD)$(k).disabled=!ready;
 $("dnext").hidden=!!d.done;$("ddel").hidden=s.g!==MINE;$("dwhen").hidden=!d.done;if(document.activeElement!==$("when"))$("when").value=d.done||"";
 for(const k of FLD)if(!dirty.has(k)&&document.activeElement!==$(k))$(k).value=d[k]||"";
 const m=d.sum,ul=(h,a)=>a?.length?`<h4>${h}</h4><ul>${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"";
 $("old").hidden=!m;$("sum").innerHTML=m?`<p>${esc(m.overview)}</p>${ul("Main points",m.points)}${ul("Scriptures mentioned",m.scriptures)}${m.quotes?.length?"<h4>In his words</h4>"+m.quotes.map(x=>`<blockquote>“${esc(x)}”</blockquote>`).join(""):""}${ul("To think about",m.questions)}<p class="hint">Written by Claude from ${m.from==="notes"?"your notes, not the sermon itself":"the sermon text you gave"}. Check it against the sermon.</p>`:"";}
function open(id){cur=id;pl=false;$("pst").textContent="Saving your place also counts as listening today.";dirty=new Set();$("nst").textContent="Saves as you type.";document.activeElement?.blur();head();
 if(draft[id]){for(const k in draft[id]){$(k).value=draft[id][k];dirty.add(k)}$("nst").textContent="These words have not saved yet. Type to try again."}
 $("dlg").showModal();$("dlg").scrollTop=0}
async function flush(){clearTimeout(timer);if(!dirty.size||!cur||!ready)return;const id=cur,v={};for(const k of dirty)v[k]=$(k).value;dirty=new Set();$("nst").textContent="Saving…";
 const ok=await save(id,v);if(ok)delete draft[id];else draft[id]={...v,...draft[id]};
 if(cur===id){if(!ok)for(const k in v)if(!dirty.has(k)){dirty.add(k);$(k).value=v[k]}$("nst").textContent=ok?(dirty.size?"Saving…":"Saved."):"Not saved. Your words are still here; type to try again."}}
for(const k of FLD){$(k).oninput=()=>{dirty.add(k);clearTimeout(timer);timer=setTimeout(flush,900)};$(k).onblur=flush}
$("copy").onclick=async()=>{const t=$("dt").textContent+"\n"+$("dd").textContent+"\n"+FLD.filter(k=>$(k).value.trim()).map(k=>"\n"+document.querySelector(`label[for=${k}]`).textContent+"\n"+$(k).value.trim()+"\n").join("");
 try{await navigator.clipboard.writeText(t);$("nst").textContent="Copied."}catch(e){$("nst").textContent="Copying is not allowed here."}};
$("ph").oninput=$("pm").oninput=()=>{pl=true};
$("psv").onclick=async()=>{const id=cur,x=all().find(z=>z.id===id),d=get(id),h=+$("ph").value||0,m=+$("pm").value||0,v=Math.round(h*60+m),say2=t=>{if(cur===id)$("pst").textContent=t};
 if(h<0||m<0||v>900){say2("Enter the hours and minutes shown on the player.");return}
 if(x.m&&v>=x.m){say2(`This sermon is ${hm(x.m)} long. If you reached the end, tap Tick as listened.`);return}
 const old=d.at||0,k=day();if(v===old){pl=false;say2("That place is already saved.");return}
 const ok=await save(id,{at:v,log:{...d.log,[k]:Math.max(0,(d.log?.[k]||0)+v-old)}});
 if(!ok){say2("Not saved. Try again.");return}if(cur===id)pl=false;say2(v?`Saved. You will carry on from ${hm(v)}.`:"Place cleared.");if(v&&get("_plan").next!==id)save("_plan",{next:id})};
const form=()=>({k:$("pk").value,n:$("pk").value=="pdf"?1:Math.round(+$("pn").value),start:$("pf").value||day()}),okn=f=>f.k=="pdf"||f.n>=1&&f.n<=({day:20,week:100,min:600})[f.k];
const want2=id=>{if(grp(id))return{k:pace(id)?.k||USUAL[id],n:pace(id)?.n||0,ok:true};const k=$("k"+id).value,n=k=="own"?Math.round(+$("n"+id).value):0;return{k,n,ok:k!="own"||n>=1&&n<=50}},paceNew=id=>{const P=pace(id),w=want2(id);return w.k!=(P?.k||USUAL[id])||w.k=="own"&&w.n!=P.n};
const peekB=id=>{$("b"+id).hidden=!$("s"+id).checked;const w=want2(id),G=grp(id);$("k"+id).hidden=!!G;$("w"+id).hidden=w.k!="own"||!!G;if(G){$("v"+id).textContent=`You are reading this with ${G.n}. To choose your own pace, tap Leave the group under More.`;return}if(!whole(id).length)return;if(!w.ok){$("v"+id).textContent="Choose 1 to 50 chapters a day.";return}
 const got=readSet(id),all=whole(id).length,end=got.size==all,changed=paceNew(id),had=end?"":pack(got),left=end&&changed?all:all-got.size;
 if(!left){$("v"+id).textContent="You have finished this. Choose another pace to read it again.";return}
 if(!changed){$("v"+id).textContent=got.size?`${got.size} of ${all} chapters read.`:"";return}
 const D=share(id,{...w,had}).length,x=left/D,a=$("pf").value,from=a>day()?a:day(),per=w.k=="own"?"":x<1.1?"About 1 chapter a day. ":`About ${Math.round(x)} chapters a day. `;
 $("v"+id).textContent=(end?"This starts a new reading. ":got.size?`Your ${got.size} chapters stay read, and the other ${left} are shared out again. `:"")+per+`You would finish around ${dateOf(D,from).toLocaleDateString(undefined,{month:"long",year:"numeric"})}.`};
for(const id in PLANS){$("k"+id).innerHTML=Object.keys(PACE[id]).map(k=>`<option value="${k}">Finish in ${SPAN[k]}</option>`).join("")+'<option value="own">My own pace: chapters a day</option>';$("k"+id).onchange=$("n"+id).oninput=$("s"+id).onchange=()=>peekB(id)}
const peek=()=>{const f=form();$("pk").disabled=!!grp("_plan");for(const id in PLANS)peekB(id);$("pnw").hidden=f.k=="pdf";const F=okn(f)&&finish(f.start===base()?{...f,start:""}:f,all());$("pv").textContent=F?`You would finish around ${F.d.toLocaleDateString(undefined,{month:"long",year:"numeric"})}.`:""};
$("pn").oninput=$("pk").onchange=$("pf").onchange=peek;
$("pedit").onclick=()=>{const P=plan(),isNew=!get("_plan").start;$("pn").value=P.n;$("pk").value=P.k;$("pf").value=base();for(const k in PLANS){$("s"+k).checked=shown(k);$("k"+k).value=pace(k)?.k||USUAL[k];$("n"+k).value=pace(k)?.n||(k=="_nt"?2:3)}$("hello").hidden=$("old2").hidden=!isNew;$("iosn").hidden=!(isNew&&ios&&!standalone);$("pe").textContent="";$("pgo").disabled=!ready;peek();$("pdl").showModal()};$("px").onclick=()=>$("pdl").close();
$("pgo").onclick=async()=>{const f=form();if(!okn(f)){$("pe").textContent="Choose up to 20 sermons a day, 100 a week or 600 minutes a day.";return}const P=get("_plan"),same=P.k===f.k&&P.n===f.n&&P.from,moved=P.start&&P.start!==f.start;if(Object.keys(PLANS).some(id=>$("s"+id).checked&&!want2(id).ok)){$("pe").textContent="Choose 1 to 50 chapters a day.";return}
 for(const id in PLANS)if($("s"+id).checked&&paceNew(id)){const{k,n}=want2(id),got=readSet(id),end=got.size==whole(id).length,had=end?"":pack(got),x={pace:k==USUAL[id]&&!had?null:{k,n,had},ticks:Object.fromEntries(Object.keys(get(id).ticks||{}).map(t=>[t,""])),start:moved||!P.start||f.start>day()?"":day()};
  if(end)x.fin=[...(get(id).fin||[]),ended(id)];if(!await save(id,x)){$("pe").textContent="Not saved. Try again.";return}}
 if(moved)for(const id in PLANS)if(get(id).start&&!grp(id)&&!await save(id,{start:""})){$("pe").textContent="Not saved. Try again.";return}
 if(await save("_plan",{...f,...(moved&&!grp("_plan")?{sstart:""}:{}),from:same?P.from:day(),show:{_nt:$("s_nt").checked,_bible:$("s_bible").checked}}))$("pdl").close();else $("pe").textContent="Not saved. Try again."};
// backup
const DATE=/^\d{4}-\d\d-\d\d$/,KEY=/^(\d\d-\d{4}[A-Z]?|_plan|_nt|_bible|_verse|_pray)$/;
const give=async(filename,data,st="bst")=>{try{await local.save({filename,data});$(st).textContent=filename+" is ready. Keep it somewhere safe, such as your email or Google Drive.";return true}
 catch(e){$(st).textContent="The file was not saved. Tap the button to try again.";return false}};
$("bsave").onclick=async()=>{if(ready&&await give("sermon-backup-"+day()+".json",JSON.stringify({app:"daily-sermon-listener",saved:day(),items:Object.fromEntries(my)},null,1)))save("_plan",{backup:day()})};
$("have").onclick=()=>$("bfile").click();
const readable=(st="bst")=>{const x=all().filter(s=>FLD.some(k=>get(s.id)[k]?.trim()));if(!x.length){$(st).textContent="You have not written any summaries yet.";return}
 give("my-sermon-summaries-"+day()+".txt",x.map(s=>{const d=get(s.id);return s.t+"\n"+[s.id,nice(s.id),d.done?"Listened "+fmt(d.done):""].filter(Boolean).join(" · ")+"\n"+FLD.filter(k=>d[k]?.trim()).map(k=>"\n"+document.querySelector(`label[for=${k}]`).textContent+"\n"+d[k].trim()+"\n").join("")}).join("\n----------------------------------------\n\n"),st)};$("bread").onclick=()=>readable();
const cleanG=g=>g&&typeof g.n=="string"&&g.n.trim()&&typeof g.q=="string"&&group(g.q)?{n:g.n.slice(0,40),q:g.q}:null;
function clean(id,d,inner){const o={},str=(k,n)=>{if(typeof d[k]=="string"&&d[k].trim())o[k]=d[k].slice(0,n)};if(!d||typeof d!="object")return o;
 if((id=="_plan"||PLANS[id])&&!inner){const g=cleanG(d.grp);if(g){o.grp=g;if(d.solo&&typeof d.solo=="object"){o.solo=clean(id,d.solo,true);if(d.solo.hid===true)o.solo.hid=true}}}
 if(id=="_plan"){if(KEY.test(d.next))o.next=d.next;if(DATE.test(d.start))o.start=d.start;if(DATE.test(d.sstart))o.sstart=d.sstart;if(d.show)o.show={_nt:d.show._nt!==false,_bible:d.show._bible!==false};if(["pdf","day","week","min"].includes(d.k)&&d.n>=1&&d.n<=600){o.k=d.k;o.n=Math.round(d.n);if(DATE.test(d.from))o.from=d.from}return o}
 if(PLANS[id]){const l=Object.entries(d.ticks||{}).filter(([k,v])=>+k>=1&&+k<=(d.pace?1189:PLANS[id].r.length)&&DATE.test(v));if(l.length)o.ticks=Object.fromEntries(l);if(DATE.test(d.start))o.start=d.start;const f=Array.isArray(d.fin)?d.fin.filter(x=>DATE.test(x)):[];if(f.length)o.fin=f;const P=d.pace;if(P&&(Object.hasOwn(PACE[id],P.k)||P.k=="own"&&P.n>=1&&P.n<=50)&&/^[\d,-]{0,6000}$/.test(P.had||""))o.pace={k:P.k,n:Math.round(P.n)||0,had:P.had||""};return o}
 if(id=="_verse"){const l=Object.entries(d.known||{}).filter(([k,v])=>/^[\w :–-]{4,40}$/.test(k)&&DATE.test(v));if(l.length)o.known=Object.fromEntries(l);return o}
 if(id=="_pray"){const l=Object.entries(d.list||{}).filter(([k,v])=>/^p\w{1,30}$/.test(k)&&v&&typeof v.t=="string"&&v.t.trim()&&DATE.test(v.on)).map(([k,v])=>[k,{t:v.t.slice(0,1000),on:v.on,ans:DATE.test(v.ans)?v.ans:"",how:typeof v.how=="string"?v.how.slice(0,1000):""}]);if(l.length)o.list=Object.fromEntries(l);return o}
 for(const k of FLD)str(k,40000);str("title",200);if(d.fav===true)o.fav=true;if(DATE.test(d.done))o.done=d.done;if(d.at>0&&d.at<=900)o.at=Math.round(d.at);
 if(d.log&&typeof d.log=="object"){const l=Object.entries(d.log).filter(([k,v])=>DATE.test(k)&&v>=0&&v<=900);if(l.length)o.log=Object.fromEntries(l)}
 const m=d.sum;if(m&&typeof m.overview=="string"){const a=v=>Array.isArray(v)?v.filter(z=>typeof z=="string"):[];o.sum={overview:m.overview,points:a(m.points),scriptures:a(m.scriptures),quotes:a(m.quotes),questions:a(m.questions),from:m.from=="notes"?"notes":"text"}}return o}
$("bput").onclick=()=>$("bfile").click();
$("bfile").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f||!ready)return;location.hash="more";let J;try{J=JSON.parse(await f.text());if(J.app!=="daily-sermon-listener"||!J.items)throw 0}catch(x){$("bst").textContent="That is not a backup from this app. Choose a file named sermon-backup.";return}
 // the first version of this app had one fixed start date; its backups do not name it
 J.items._plan={start:"2027-01-01",...J.items._plan};const fresh=![...my].some(([id,d])=>d.done||d.at||PLANS[id]&&(d.fin?.length||d.pace?.had||Object.values(d.ticks||{}).some(Boolean)));
 const todo=[];for(const[id,d]of Object.entries(J.items)){if(!KEY.test(id))continue;const have=id=="_plan"&&fresh?{}:get(id),c=clean(id,d),n={};
  // known verses and prayers are joined one by one; a prayer removed here stays removed
  const k2=id=="_verse"?"known":id=="_pray"?"list":"";if(k2){const h=have[k2]||{},add=Object.entries(c[k2]||{}).filter(([k])=>!(k in h)||k2=="known"&&!h[k]);if(add.length)todo.push([id,{[k2]:{...h,...Object.fromEntries(add)}}]);continue}
  // moved dates only make sense with the start date and the reading they belong to
  if(id=="_plan"&&have.start)delete c.sstart,delete c.grp,delete c.solo;
  if(PLANS[id]){const a=c.fin?.length||0,b=have.fin?.length||0;if(a<b)continue;const was=readSet(id);if(!Object.keys(c).length)continue;
   if(a>b||!was.size){const t=Object.fromEntries(Object.keys(have.ticks||{}).map(k=>[k,""]));todo.push([id,{start:"",pace:null,grp:null,solo:null,...c,ticks:{...t,...c.ticks}}]);continue}
   delete c.fin;delete c.start;delete c.grp;delete c.solo;
   // two different paces: tick here every day whose chapters the backup has read
   if(JSON.stringify(c.pace||null)!==JSON.stringify(have.pace||null)){const mine=my.get(id);my.set(id,c);const theirs=readSet(id);my.set(id,mine);c.ticks=Object.fromEntries(days(id).flatMap((x,i)=>x.every(z=>theirs.has(z))?[[i+1,day()]]:[]))}delete c.pace}
  if(c.log&&have.at)delete c.log,delete c.at;if(c.ticks){const t={...c.ticks};for(const k in have.ticks||{})if(have.ticks[k])t[k]=have.ticks[k];if(Object.keys(t).some(k=>!have.ticks?.[k]))n.ticks=t;delete c.ticks}
  for(const k in c)if(have[k]==null||have[k]==="")n[k]=c[k];if(Object.keys(n).length)todo.push([id,n])}
 if(!todo.length){$("bst").textContent="Everything in that backup is already here.";return}
 $("bput").disabled=true;let n=0;for(const[id,x]of todo){$("bst").textContent=`Putting back ${n+1} of ${todo.length}…`;if(!await save(id,x))break;n++;}
 $("bput").disabled=false;if($("pdl").open&&n)$("pdl").close();$("bst").textContent=n==todo.length?`Put back ${n} saved ${n==1?"item":"items"}. Anything you already had here was kept as it is.`:`${n} of ${todo.length} put back. Wait a minute, then choose the same file again to finish.`};
$("rd").onclick=$("rl").onclick=bclick;$("rx").onclick=()=>$("rdl").close();$("rdl").onclose=()=>{rp=""};
$("odel").onclick=()=>save(cur,{sum:null});
$("dx").onclick=()=>$("dlg").close();$("dlg").onclose=()=>{flush();cur=null};
$("dtick").onclick=()=>tick(cur);$("when").onchange=e=>{if(e.target.value&&e.target.value<=day())save(cur,{done:e.target.value});else head()};
$("dfav").onclick=()=>save(cur,{fav:!get(cur).fav});
$("dnext").onclick=()=>{save("_plan",{next:cur});$("dlg").close()};
let sure=0;$("ddel").onclick=async()=>{if(Date.now()-sure>4000){sure=Date.now();$("ddel").textContent="Tap again to remove it and your summary";setTimeout(()=>$("ddel").textContent="Remove from list",4000);return}
 const id=cur;dirty=new Set();$("dlg").close();try{await chain[id];await col.doc(id).delete();my.delete(id);draw()}catch(e){say("That was not removed. Try again.")}};
let lock=0;$("sd").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.open){open(b.dataset.open);return}if(Date.now()-lock<900)return;lock=Date.now();tick(b.dataset.tick)};
$("topen").onclick=e=>open(e.target.dataset.id);
const VIEWS=["today","sermons","progress","more"],view=()=>{const v=VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):"today";for(const x of VIEWS)$("v-"+x).hidden=x!==v;
 document.querySelectorAll("nav a").forEach(a=>a.hash==="#"+v?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));scrollTo(0,0)};
addEventListener("hashchange",view);view();
$("list").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.g){const g=b.dataset.g;opened.has(g)?opened.delete(g):opened.add(g);draw();return}b.dataset.tick?tick(b.dataset.tick):open(b.dataset.open)};
$("q").oninput=$("f").onchange=draw;
$("add").onclick=()=>{$("ast").textContent="";$("asave").disabled=!ready;$("adl").showModal()};$("ax").onclick=()=>$("adl").close();
$("asave").onclick=async()=>{const lines=$("bulk").value.split("\n").filter(l=>l.trim()),P=parse($("bulk").value,MINE),have=new Set(all().map(s=>s.id)),N=P.filter(s=>!have.has(s.id)&&have.add(s.id));
 if(!P.length){$("ast").textContent="Start each line with a code such as 58-0720, then the title.";return}
 $("asave").disabled=true;let ok=0;const left=[];
 for(const s of N){$("ast").textContent=`Adding ${ok+1} of ${N.length}…`;if(await save(s.id,{title:s.t}))ok++;else{left.push(...N.slice(N.indexOf(s)));break}}
 const bad=lines.filter(l=>!RE.test(l));$("bulk").value=[...left.map(s=>s.id+" "+s.t),...bad].join("\n");
 $("ast").textContent=`${ok} added, ${P.length-N.length} already in your list.`+(left.length?" The rest did not save; try again in a minute.":"")+(bad.length?` ${bad.length} lines had no date code.`:"");$("asave").disabled=false};

(async()=>{
 try{const[r,b]=await Promise.all([fetch("sermons.json"),fetch("bible.json")]);fetch("verses.json").then(x=>x.json()).then(x=>{VERSES=x;verse();also()}).catch(()=>{});fetch("audio.json").then(x=>x.json()).then(x=>{AUD=x}).catch(()=>{});if(!r.ok||!b.ok)throw 0;const J=await r.json(),K=await b.json(),y=s=>s.d?"Sermons of 19"+s.id.slice(0,2):"Not in the sermon plan";
  PLANS._nt.r=K.nt;PLANS._bible.r=K.bible;LAST=Math.max(...J.map(s=>s.d||0));
  const inSet=new Set(Object.values(SETS).flat());
  BASE=[...Object.entries(SETS).flatMap(([g,a])=>a.map(i=>({...J.find(s=>s.id===i),g}))),...J.filter(s=>!inSet.has(s.id)).map(s=>({...s,g:y(s)}))]}
 catch(e){say("The sermon list did not load. Reload the page to try again.");return}
 draw();
 col=local.items;
 col.onSnapshot(q=>{const n=new Map(q.docs.map(d=>[d.id,d.data()]));for(const id in busy)if(busy[id])my.has(id)?n.set(id,my.get(id)):n.delete(id);my=n;
  if(!q.metadata.fromCache&&!ready){ready=true;$("pgo").disabled=false;say("");if(!get("_plan").start)tell();if(!arrive()&&!get("_plan").start)$("pedit").onclick();navigator.storage?.persist?.().catch(()=>{});if(dirty.size)flush()}draw()},
  ()=>{ready=false;say("This browser is not letting the app save. If you are in private browsing, open the app in a normal window.");draw()});
})();
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
// daily reminder: the phone's own calendar does the reminding
const two=n=>String(n).padStart(2,"0");$("rtime").innerHTML=[...Array(48)].map((_,i)=>{const h=i>>1,m=i%2*30;return `<option value="${two(h)}${two(m)}" ${i==12?"selected":""}>${new Date(2027,0,1,h,m).toLocaleTimeString(undefined,{hour:"numeric",minute:"2-digit"})}</option>`}).join("");
const remind=()=>{const v=$("rtime").value,d=day(ago(-1)).replace(/-/g,""),z=Intl.DateTimeFormat().resolvedOptions().timeZone;$("rcal").href="remind/"+v+".ics";
 $("rgoo").href="https://calendar.google.com/calendar/render?"+new URLSearchParams({action:"TEMPLATE",text:"Time for today's sermon and Bible reading",details:"Open the app: https://daily-sermons.github.io/",dates:`${d}T${v}00/${d}T${v.slice(0,2)}${v[2]=="0"?"15":"45"}00`,recur:"RRULE:FREQ=DAILY",...(z?{ctz:z}:{})})};
$("rtime").onchange=remind;remind();if(ios)$("rcal").after($("rgoo"));
// size of the writing, kept for this device only
const grow=v=>document.documentElement.style.setProperty("--z",v);try{const v=localStorage.getItem("size");if(["1.2","1.4"].includes(v)){$("size").value=v;grow(v)}}catch(e){}
$("size").onchange=()=>{grow($("size").value);try{localStorage.setItem("size",$("size").value)}catch(e){}};

// a verse to memorise each week, from Monday, the same for everybody; more words are hidden each day
let mem=null;const pool=()=>VERSES.filter(v=>v[0].length<=150),weekNo=(s=day())=>Math.max(0,Math.floor((since(s)+4)/7)),weekly=(w=weekNo())=>{const p=pool();return p[w%p.length]},knows=r=>get("_verse").known?.[r]||"";
function also(){const v=VERSES.length&&weekly();$("mnow").textContent=v?v[1]+(knows(v[1])?" ✓":""):"";const l=prayers(),o=l.filter(x=>!x.ans).length;$("prnow").textContent=!ready?"":l.length?`${o} to pray for`:"Start one";$("mopen").disabled=!v;if(mem&&$("mdl").open)drawM()}
// the words go in the same mixed order every time, so a word once hidden stays hidden as more go
function hiding(ref,N){const r=i=>{let h=7;for(const c of ref+i)h=(h*31+c.charCodeAt(0))>>>0;h^=h>>>15;return Math.imul(h,2654435761)>>>0};return[...Array(N).keys()].sort((a,b)=>r(a)-r(b)||a-b)}
function drawM(){const[t,r]=mem.v,W=t.split(" "),n=Math.round(W.length*mem.lv/6),hid=new Set(hiding(r,W.length).slice(0,n)),on=knows(r);
 $("ms").textContent=r===weekly()[1]?"This week's verse":"Another verse";$("mr").textContent=r;
 $("mv").innerHTML=W.map((w,i)=>{if(!hid.has(i)||mem.peek.has(i))return esc(w);const m=w.match(/^([^\w]*)(.*?)([^\w]*)$/);return `${esc(m[1])}<button class="gap" data-w="${i}" aria-label="Hidden word, tap to see it" style="width:${Math.max(1.2,m[2].length*.5)}em"></button>${esc(m[3])}`}).join(" ");
 $("mh").textContent=on?`You know this one since ${fmt(on)}. Well done!`:!n?"Read it aloud three times, then hide some words.":n==W.length?"Every word is hidden. Say it aloud, then tap I know it.":`${n} of ${W.length} words are hidden. Say the whole verse aloud. Tap a gap to see its word.`;
 $("mless").disabled=!mem.lv;$("mmore").disabled=mem.lv>=6;$("mknow").textContent=on?"Undo: I know it":"I know it";$("mknow").disabled=!ready;
 const now=weekNo(),refs=new Set();for(let w=now;w>=Math.min(now,weekNo(base()))&&refs.size<pool().length;w--)refs.add(weekly(w)[1]);for(const k in get("_verse").known||{})if(knows(k))refs.add(k);refs.delete(r);
 $("ml").innerHTML=[...refs].filter(x=>VERSES.some(v=>v[1]===x)).map(x=>`<button class="ch" data-r="${esc(x)}"><span>${esc(x)}</span><small>${knows(x)?"I know it ✓":"Practise"}</small></button>`).join("")||'<p class="hint">A new verse comes every Monday. Earlier ones stay here so that you can practise them.</p>'}
// this week's verse starts with all its words on Monday and ends with none on Sunday
const pick=(v,lv)=>{mem={v,lv,peek:new Set()};drawM()};
$("mopen").onclick=()=>{const v=weekly();pick(v,knows(v[1])?0:((since(day())+4)%7+7)%7);$("mdl").showModal();$("mdl").scrollTop=0};$("mx").onclick=()=>$("mdl").close();
$("mless").onclick=()=>pick(mem.v,mem.lv-1);$("mmore").onclick=()=>pick(mem.v,mem.lv+1);
$("mv").onclick=e=>{const b=e.target.closest("[data-w]");if(b){mem.peek.add(+b.dataset.w);drawM()}};
$("mknow").onclick=()=>{const r=mem.v[1];save("_verse",{known:{...get("_verse").known,[r]:knows(r)?"":day()}})};
$("ml").onclick=e=>{const b=e.target.closest("[data-r]");if(b){pick(VERSES.find(v=>v[1]===b.dataset.r),0);$("mdl").scrollTop=0}};

// the prayer list: a removed prayer leaves an empty place so that an old backup does not bring it back
let edit="",sureP="";const prayers=()=>Object.entries(get("_pray").list||{}).filter(([,x])=>x).map(([id,x])=>({id,...x})),putP=(id,x)=>save("_pray",{list:{...get("_pray").list,[id]:x}});
function drawR(){const l=prayers(),by=k=>(a,b)=>a[k]<b[k]?1:a[k]>b[k]?-1:a.id<b.id?1:-1;
 const row=x=>`<div class="s ${x.ans?"done":""}"><button class="ck" data-pt="${x.id}" role="checkbox" aria-checked="${!!x.ans}" aria-label="Answered: ${esc(x.t.slice(0,80))}"><i>${x.ans?"✓":""}</i></button><button class="op" data-pe="${x.id}" aria-expanded="${edit===x.id}"><span class="pre">${esc(x.t)}</span><small>${x.ans?"Answered "+esc(fmt(x.ans)):"Since "+esc(fmt(x.on))}</small>${x.how?`<small class="pre">${esc(x.how)}</small>`:""}</button></div>`+
  (edit===x.id?`<div class="ped"><label for="pet">My prayer</label><textarea id="pet" class="sm" maxlength="1000">${esc(x.t)}</textarea>${x.ans?`<label for="peh">How God answered</label><textarea id="peh" class="sm" maxlength="1000">${esc(x.how)}</textarea>`:""}<div class="row"><button class="go" data-ps="${x.id}">Save</button><button data-pr="${x.id}">Remove</button></div></div>`:"");
 const a=l.filter(x=>!x.ans).sort(by("on")),b=l.filter(x=>x.ans).sort(by("ans"));
 $("prl").innerHTML=(a.length?`<h3>Praying for</h3><p class="hint">Tick one when God has answered it. Tap the words to change them.</p>`+a.map(row).join(""):l.length?"":'<p class="hint">Your list is empty. Write your first prayer above.</p>')+(b.length?`<h3 style="margin-top:26px">Answered</h3>`+b.map(row).join(""):"")}
$("propen").onclick=()=>{if(!ready)return;edit="";$("prs").textContent="";drawR();$("prdl").showModal();$("prdl").scrollTop=0};$("prx").onclick=()=>$("prdl").close();
$("pradd").onclick=async()=>{const t=$("prt").value.trim();if(!t){$("prs").textContent="Write your prayer first.";return}$("pradd").disabled=true;
 const ok=await putP("p"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),{t,on:day(),ans:"",how:""});$("pradd").disabled=false;if(ok)$("prt").value="";$("prs").textContent=ok?"Added.":"Not saved. Try again.";drawR()};
$("prl").onclick=async e=>{const b=e.target.closest("button");if(!b)return;const{pt,pe,ps,pr}=b.dataset,id=pt||pe||ps||pr,x=get("_pray").list?.[id];if(!x)return;let ok=true;
 // words being typed in an open prayer are kept whatever is tapped next
 const E=edit&&get("_pray").list?.[edit];if(E&&!pr){const t=$("pet").value.trim()||E.t,how=$("peh")?$("peh").value.trim():E.how;if(t!==E.t||how!==E.how)ok=await putP(edit,{...E,t,how})}
 if(!ok){$("prs").textContent="Not saved. Try again.";return}const y=get("_pray").list[id];
 if(pt){ok=await putP(id,{...y,ans:y.ans?"":day()});edit=y.ans?"":id}
 else if(pe)edit=edit===id?"":id;else if(ps)edit="";
 else if(pr){if(sureP!==id){sureP=id;b.textContent="Tap again to remove it";setTimeout(()=>{sureP="";if(b.isConnected)b.textContent="Remove"},4000);return}ok=await putP(id,null);edit="";sureP=""}
 $("prs").textContent=ok?"":"Not saved. Try again.";drawR();if(pt&&edit)$("peh")?.focus({preventScroll:true})};
$("prdl").onclose=async()=>{const E=edit&&get("_pray").list?.[edit];if(E&&$("pet")){const t=$("pet").value.trim()||E.t,how=$("peh")?$("peh").value.trim():E.how;if(t!==E.t||how!==E.how)await putP(edit,{...E,t,how})}edit=""};

// the notebook: every summary on one page, the newest listening first
$("nbopen").onclick=()=>{const x=all().filter(s=>FLD.some(k=>get(s.id)[k]?.trim())).sort((a,b)=>{const p=get(a.id).done||"9",q=get(b.id).done||"9";return p<q?1:p>q?-1:0});
 $("nbs").textContent=x.length?`${x.length} ${x.length==1?"sermon":"sermons"}`:"";$("nbprint").hidden=$("nbsave").hidden=!x.length;$("nbst").textContent="";
 $("nbl").innerHTML=x.map(s=>{const d=get(s.id);return `<article><h3>${esc(s.t)}</h3><p class="hint">${esc([nice(s.id),s.p,d.done?"Listened "+fmt(d.done):""].filter(Boolean).join(" · "))}</p>${FLD.filter(k=>d[k]?.trim()).map(k=>`<h4>${esc(document.querySelector(`label[for=${k}]`).textContent)}</h4><p class="pre">${esc(d[k].trim())}</p>`).join("")}</article>`}).join("")||"<p>Your notebook is empty. Open a sermon and write your summary, and it will be here.</p>";
 $("nbdl").showModal();$("nbdl").scrollTop=0};
$("nbx").onclick=()=>$("nbdl").close();$("nbdl").onclose=()=>{document.body.classList.remove("prints");$("paper").innerHTML=""};$("nbsave").onclick=()=>readable("nbst");
$("nbprint").onclick=()=>{$("paper").innerHTML="<h1>My sermon notebook</h1>"+$("nbl").innerHTML;document.body.classList.add("prints");try{print()}catch(e){$("nbst").textContent="Printing did not open. Use Save as a file."}};

// today's verse as a picture: black cover, gilt line, red ribbon
let shot=null;async function paint(t,r){const S=1080,c=document.createElement("canvas");c.width=c.height=S;const g=c.getContext("2d"),F=(w,n)=>`${w} ${n}px Newsreader, Georgia, serif`;
 try{await Promise.all([document.fonts.load(F(500,60)),document.fonts.load(F(600,40))])}catch(e){}
 g.fillStyle="#1c1b1a";g.fillRect(0,0,S,S);g.strokeStyle="#b8923f";g.lineWidth=6;g.strokeRect(45,45,S-90,S-90);g.lineWidth=2;g.strokeRect(60,60,S-120,S-120);
 g.fillStyle="#b3152a";g.beginPath();g.moveTo(880,0);g.lineTo(944,0);g.lineTo(944,210);g.lineTo(912,178);g.lineTo(880,210);g.fill();
 let n=84,L;for(;;n-=2){g.font=F(500,n);L=[""];for(const w of t.split(" ")){const x=(L[L.length-1]+" "+w).trim();g.measureText(x).width>820?L.push(w):L[L.length-1]=x}if(L.length*n*1.28<=590||n<=34)break}
 const H=L.length*n*1.28,y=250+(620-H)/2;g.fillStyle="#fff";g.textBaseline="middle";L.forEach((l,i)=>g.fillText(l,130,y+n*1.28*(i+.5)));
 g.fillStyle="#d9b665";g.font=F(600,48);g.fillText(r,130,Math.min(905,y+H+52));g.fillStyle="#b5afa5";g.font=F(500,30);g.fillText("daily-sermons.github.io",130,972);return c}
$("vshare").onclick=async()=>{const t=$("vt").textContent,r=$("vr").textContent;let c;try{c=await paint(t,r)}catch(e){return}$("vimg").src=c.toDataURL("image/png");$("vimg").alt=`${t} ${r}`;const b=await new Promise(y=>c.toBlob(y,"image/png"));shot=b&&new File([b],"verse-"+day()+".png",{type:"image/png"});
 $("vst").textContent="";let can=false;try{can=!!shot&&!!navigator.canShare?.({files:[shot]})}catch(e){}$("vgo").hidden=!can;if(!$("vdl").open)$("vdl").showModal()};
$("vgo").onclick=async()=>{try{await navigator.share({files:[shot]});$("vdl").close()}catch(e){if(e.name!="AbortError")$("vst").textContent="Sharing did not open. Save the picture, then send it."}};
$("vsave").onclick=async()=>{try{await local.save({filename:shot.name,data:shot});$("vst").textContent="The picture is saved."}catch(e){if(e.name!="AbortError")$("vst").textContent="The picture was not saved. Press and hold it instead."}};$("vx").onclick=()=>$("vdl").close();

// reading together: the whole plan is inside the link, after the #, which browsers do not send to any website.
// Joining puts the person's own reading aside as "solo"; leaving brings it back with what was read in the group.
const SITE="https://daily-sermons.github.io/",GID=["_nt","_bible"],SHORT={_nt:"nt",_bible:"b"};let invite=null,joining=null;
function group(text){const m=String(text||"").match(/g=1&[^\s"<>]{1,400}/);if(!m)return null;const q=new URLSearchParams(m[0]),s=q.get("s")||"",d=new Date(s+"T12:00:00"),g={q:m[0],s,n:(q.get("n")||"").replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,40)||"my group",p:{},serm:q.get("v")==="1"};
 if(!DATE.test(s)||isNaN(d)||day(d)!==s||s<"2026-01-01"||s>"2099-12-31")return null;
 for(const id of GID){const x=q.get(SHORT[id]);if(x==null)continue;const n=/^d([1-9]|[1-4]\d|50)$/.exec(x);if(n)g.p[id]={k:"own",n:+n[1],had:""};else if(Object.hasOwn(PACE[id],x))g.p[id]=x==USUAL[id]?null:{k:x,n:0,had:""};else return null}
 return g.serm||Object.keys(g.p).length?g:null}
const mine=()=>["_plan",...GID].map(id=>grp(id)).find(Boolean)||null,inGroup=q=>mine()?.q===q;
const lines=g=>[...Object.keys(g.p).map(id=>nm(id,g.p[id])),...(g.serm?["The sermon plan, day by day"]:[])],lastDay=g=>{const e=[...Object.keys(g.p).map(id=>split(id,g.p[id]).length),...(g.serm?[LAST]:[])];return dateOf(Math.max(...e),g.s)};
const long=s=>dateOf(1,s).toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long",year:"numeric"}),full=q=>SITE+"#"+q;
function drawG(){const g=mine(),G=g&&group(g.q);$("gnow").textContent=G?`You are reading with ${G.n}: ${lines(G).join("; ")}. ${G.s>day()?"It starts":"It started"} on ${long(G.s)}.`:"Make one link for your youths, family or friends. Everyone who opens it gets the same plan from the same day.";
 $("gshare").hidden=$("gleave").hidden=!G;$("gmake").classList.toggle("go",!G);$("gmake").disabled=$("gjoin").disabled=$("gleave").disabled=!ready}
for(const id of GID){$("gk"+id).innerHTML='<option value="own">Chapters a day</option>'+Object.keys(PACE[id]).map(k=>`<option value="${k}">Finish in ${SPAN[k]}</option>`).join("")}
function made(){const q=new URLSearchParams();q.set("g","1");q.set("s",$("gfrom").value);q.set("n",$("gname").value.trim());for(const id of GID)if($("g"+id).checked)q.set(SHORT[id],$("gk"+id).value=="own"?"d"+Math.round(+$("gn"+id).value):$("gk"+id).value);if($("gserm").checked)q.set("v","1");q.set("z","1");return group(q.toString())}
function peekG(){for(const id of GID){$("gb"+id).hidden=!$("g"+id).checked;$("gw"+id).hidden=$("gk"+id).value!="own"}const g=made(),none=!$("gserm").checked&&!GID.some(id=>$("g"+id).checked);
 $("gv").textContent=none?"Choose at least one plan.":!g?"Check the first day, and choose 1 to 50 chapters a day.":`From ${long(g.s)} to about ${lastDay(g).toLocaleDateString(undefined,{month:"long",year:"numeric"})}.`;return g}
for(const x of["gname","gfrom","gserm","g_nt","gk_nt","gn_nt","g_bible","gk_bible","gn_bible"])$(x).oninput=$(x).onchange=peekG;
$("gmake").onclick=()=>{const d=(8-new Date().getDay())%7;$("gfrom").value=day(ago(-d));peekG();$("gdl").showModal();$("gdl").scrollTop=0};$("gx").onclick=()=>$("gdl").close();
function invites(g){invite=g;$("sh").textContent="Share the group link";$("smsg").value=`Let us read together! ${g.n}\n${lines(g).join("\n")}\n${g.s>day()?"We start":"We started"} on ${long(g.s)}.\n\nOpen this link and tap Join this group:\n${full(g.q)}\n\nOn iPhone: copy this link, open the app from your Home Screen, tap More, then Join with a link.`;$("sst").textContent="";$("sgo").hidden=!navigator.share;wa();$("sdl").showModal()}
$("ggo").onclick=()=>{const g=peekG();if(!g)return;if(!$("gname").value.trim()){$("gv").textContent="Give your group a name first.";$("gname").focus();return}$("gdl").close();invites(g)};
$("gshare").onclick=()=>{const g=group(mine()?.q);if(g)invites(g)};
function showJ(g){joining=g;const phone=ios&&!standalone;$("jask").hidden=!!g;$("jios").hidden=!g||!phone;$("jwhat").hidden=$("jgo").hidden=!g;$("jst").textContent="";$("jt").textContent=g?g.n:"Join with a link";$("jkeep").hidden=true;
 if(g){const here=inGroup(g.q),old=mine(),done=Object.keys(g.p).filter(id=>readSet(id).size),n=Math.round((since(day())-since(g.s)))+1;
  $("jwhat").innerHTML=`<h3>You are invited to read together</h3>${lines(g).map(x=>`<p>${esc(x)}</p>`).join("")}<p>${n<1?"Starts":"Started"} on ${esc(long(g.s))}${n>1?`. Today is day ${n}`:""}.</p>`+(here?"<p><b>You have already joined this group.</b></p>":`<p class="hint">${old?`You will leave ${esc(old.n)} first. `:""}${get("_plan").start?"Your own plan is kept, and you go back to it if you leave the group. ":""}Your ticks and notes stay private.</p>`);
  $("jgo").hidden=here;$("jkeep").hidden=here||!done.length;$("jhave").checked=done.some(id=>readSet(id).size<whole(id).length)}
 if(!$("jdl").open)$("jdl").showModal();$("jdl").scrollTop=0}
// true when the app was opened from a group link
function arrive(){if(!/[#&]g=1&/.test(location.hash))return false;const g=group(location.hash);showJ(g);if(!g)$("jst").textContent="That link is not complete. Ask for it again, or paste it here.";return true}
addEventListener("hashchange",()=>{if(ready)arrive()});
$("gjoin").onclick=()=>{$("jin").value="";showJ(null)};$("jx").onclick=()=>$("jdl").close();
$("jopen").onclick=()=>{const g=group($("jin").value);if(!g){$("jst").textContent="That is not a group link. Copy the whole link and paste it again.";return}$("jin").value="";showJ(g)};
$("jdl").onclose=()=>{$("jin").value="";if(/g=1&/.test(location.hash))history.replaceState(null,"","#today");if(ready&&!get("_plan").start)$("pedit").onclick()};
$("jcopy").onclick=async()=>{try{await navigator.clipboard.writeText(full(joining.q));$("jst").textContent="Copied. Now open the app from your Home Screen, tap More, then Join with a link."}catch(e){$("jst").textContent="Press and hold the link in your message to copy it."}};
const wipe=id=>Object.fromEntries(Object.keys(get(id).ticks||{}).map(k=>[k,""]));
async function leave(){const show={_nt:shown("_nt"),_bible:shown("_bible")};let hid=false;
 for(const id of GID)if(grp(id)){const s=get(id).solo;let x={};
  if(s){const now=readSet(id),me=my.get(id);my.set(id,s);const was=readSet(id),P=pace(id);my.set(id,me);const all=whole(id).length,both=new Set([...was,...now]);
   if(both.size===was.size){x={ticks:{...wipe(id),...s.ticks},start:s.start||"",pace:P};if(s.hid){show[id]=false;hid=true}}
   else if(both.size===all)x={ticks:{...wipe(id),...Object.fromEntries(PLANS[id].r.map((_,i)=>[i+1,day()]))},start:"",pace:null};
   // the own plan goes on from today with every chapter read in either one
   else x={ticks:wipe(id),start:day(),pace:{k:P?.k||USUAL[id],n:P?.n||0,had:pack(both)}}}
  if(!await save(id,{...x,grp:null,solo:null}))return false}
 if(grp("_plan")||hid){const s=grp("_plan")&&get("_plan").solo;if(!await save("_plan",{show,...(s?{k:s.k||"pdf",n:s.n||1,from:s.from||day(),sstart:s.sstart||""}:{}),...(grp("_plan")?{grp:null,solo:null}:{})}))return false}
 return true}
async function join(g,keepT){const isNew=!get("_plan").start,tag={n:g.n,q:g.q};if(mine()&&!await leave())return false;
 const P=get("_plan"),show={_nt:!isNew&&shown("_nt")||"_nt"in g.p,_bible:!isNew&&shown("_bible")||"_bible"in g.p},hid={_nt:!shown("_nt"),_bible:!shown("_bible")};
 for(const id in g.p){const d=get(id),got=readSet(id),T={};if(keepT)split(id,g.p[id]).forEach((x,i)=>{if(x.every(c=>got.has(c)))T[i+1]=day(ago(1))});
  const ticks=Object.fromEntries(Object.entries(d.ticks||{}).filter(([,v])=>v));
  if(!await save(id,{ticks:{...wipe(id),...T},start:g.s,pace:g.p[id],grp:tag,solo:isNew?null:{ticks,start:d.start||"",pace:d.pace||null,...(hid[id]?{hid:true}:{})}}))return false}
 return save("_plan",{show,...(isNew?{start:day(),k:"pdf",n:1,from:day()}:{}),...(g.serm?{k:"pdf",n:1,from:P.from||day(),sstart:g.s,grp:tag,solo:isNew?null:{k:P.k||"pdf",n:P.n||1,from:P.from||"",sstart:P.sstart||""}}:{})})}
$("jgo").onclick=async()=>{const g=joining;if(!g||!ready)return;$("jgo").disabled=true;const ok=await join(g,!$("jkeep").hidden&&$("jhave").checked);$("jgo").disabled=false;if(!ok){$("jst").textContent="Not saved. Try again.";return}
 $("jdl").close();location.hash="today";offer(`You are reading with ${g.n}. ${g.s>day()?"It starts on "+long(g.s)+".":"Today's part is ready."}`,leave)};
let sureG=0;$("gleave").onclick=async()=>{const b=$("gleave");if(Date.now()-sureG>4000){sureG=Date.now();b.textContent="Tap again to leave";setTimeout(()=>b.textContent="Leave the group",4000);return}
 sureG=0;b.textContent="Leave the group";$("gst").textContent=await leave()?"You have left the group. Everything you read is still counted.":"Not saved. Try again."};
$("ver").textContent="Version "+V;
let seen=day();setInterval(()=>{if(day()!==seen){seen=day();draw()}},60000);

// sharing: a plain message the person can edit; it never holds summaries or notes
function message(){const L=all(),td=day(),n=dayNo(),D=L.filter(s=>get(s.id).done),now=D.filter(s=>get(s.id).done===td),part=L.filter(s=>!get(s.id).done&&get(s.id).log?.[td]>0),
  read=Object.keys(PLANS).flatMap(id=>rd(id).filter((_,i)=>get(id).ticks?.[i+1]===td)),k=+$("f2").textContent||0,o=[];
 o.push(plan().k=="pdf"&&n>=1&&n<=LAST?`My sermon listening, day ${n}`:"My sermon listening");
 if(now.length)o.push("Heard today: "+now.map(s=>s.t).join("; "));
 if(part.length)o.push("Listening to: "+part.map(s=>`${s.t} (${hm(get(s.id).at||0)} so far)`).join("; "));
 if(read.length)o.push("Read today: "+read.join("; "));
 for(const id in PLANS)if(PLANS[id].r.length&&!firstGap(id)&&ended(id)===td)o.push(`I have finished the whole ${BOOK[id]}!`);
 o.push(`So far: ${D.length} ${D.length==1?"sermon":"sermons"}`+(k>1?`, ${k} days in a row`:""),"Follow along: https://daily-sermons.github.io/");return o.join("\n")}
const wa=()=>{$("swa").href="https://wa.me/?text="+encodeURIComponent($("smsg").value)};
$("share").onclick=()=>{if(!ready)return;$("smsg").value=message();$("sst").textContent="";$("sgo").hidden=!navigator.share;wa();$("sdl").showModal()};
$("smsg").oninput=wa;$("sx").onclick=()=>$("sdl").close();$("sdl").onclose=()=>{$("sh").textContent="Share my progress";if(invite){const g=invite;invite=null;if(!inGroup(g.q))showJ(g)}};
$("sgo").onclick=async()=>{try{await navigator.share({text:$("smsg").value});$("sdl").close()}catch(e){if(e.name!="AbortError")$("sst").textContent="Sharing did not open. Try WhatsApp or Copy."}};
$("scopy").onclick=async()=>{try{await navigator.clipboard.writeText($("smsg").value);$("sst").textContent="Copied. Paste it into any chat."}catch(e){$("smsg").select();$("sst").textContent="Press and hold the message to copy it."}};
// installing, updates and the backup reminder share one bar under the header
// NEWS is shown once after an update; change the id and the words together when there is something to tell people
const NEWS={id:"2027-01-02-catchup",t:"New: when you catch up on your Bible reading, every day now has Read and Listen."};
const told=()=>{try{return localStorage.getItem("news")===NEWS.id}catch(e){return true}},tell=()=>{try{localStorage.setItem("news",NEWS.id)}catch(e){}};
// a new version goes in by itself when nobody is in the middle of something: just after opening, or when the app is put away
let touched=false;const began=Date.now();for(const k of["pointerdown","keydown"])addEventListener(k,()=>{touched=true},{capture:true,once:true});
const quiet=()=>!document.querySelector("dialog[open]")&&A.paused&&!dirty.size&&!$("prt").value&&!$("jin").value&&!Object.values(busy).some(Boolean)&&!$("q").value;
const renew=()=>{if(fresh2&&quiet()&&(document.visibilityState=="hidden"||!touched&&Date.now()-began<20000))fresh2.postMessage("update")};
let ask=null,fresh2=null,hideNote=false;const standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
function note(){let t="",b="",f=null,low=false;const P=get("_plan"),n=[...my.values()].filter(d=>d.done).length+Object.keys(PLANS).reduce((a,k)=>a+Object.values(get(k).ticks||{}).filter(Boolean).length,0);
 if(fresh2){t="A new version of the app is ready.";b="Update now";f=()=>fresh2.postMessage("update")}
 else if(back){t=back.t;b="Undo";f=()=>{const u=back.f;back=null;note();u()}}
 else if(ready&&get("_plan").start&&!told()){t=NEWS.t;b="OK";f=()=>{tell();note()}}
 else if(hideNote){}
 else if(ios&&!standalone){t="On iPhone and iPad, add this app to your Home Screen before you begin: in Safari tap Share, then Add to Home Screen. It keeps its own separate progress.";b="Not now";f=()=>{hideNote=true;note()}}
 else if(ask){t="Put this app on your device so it opens with one tap, even without internet.";b="Install";f=async()=>{const a=ask;ask=null;a.prompt();await a.userChoice;note()}}
 else if(ready&&n>=10&&(!P.backup||P.backup<day(ago(30)))){t=P.backup?"Your last backup was on "+fmt(P.backup)+".":"You have not saved a backup yet. Your progress is only on this device.";b="Save a backup";low=true;f=()=>{location.hash="more";$("bsave").onclick()}}
 // the backup reminder waits below today's list; the others sit above it
 const bar=$("note"),home=$("v-today"),top=home.querySelector(".verse");if(low?bar!==home.lastElementChild:top.nextElementSibling!==bar)low?home.append(bar):top.after(bar);
 $("note").hidden=!t;$("notet").textContent=t;$("noteb").textContent=b;$("noteb").onclick=f}
addEventListener("beforeinstallprompt",e=>{e.preventDefault();ask=e;note()});addEventListener("appinstalled",()=>{ask=null;note()});
if("serviceWorker"in navigator){const had=!!navigator.serviceWorker.controller;let going=false;
 navigator.serviceWorker.addEventListener("controllerchange",async()=>{if(had&&!going){going=true;await flush();location.reload()}});
 navigator.serviceWorker.register("sw.js").then(r=>{const w=s=>{if(s&&navigator.serviceWorker.controller){fresh2=s;note();renew()}};w(r.waiting);
  let last=Date.now();document.addEventListener("visibilitychange",()=>{if(document.visibilityState=="hidden")renew();else if(Date.now()-last>18e5){last=Date.now();r.update().catch(()=>{})}});
  r.addEventListener("updatefound",()=>{const s=r.installing;s?.addEventListener("statechange",()=>{if(s.state=="installed")w(s)})})}).catch(()=>{})}
}
