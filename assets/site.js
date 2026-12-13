{
const $=id=>document.getElementById(id);
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,".");

/* menu a scomparsa su telefono */
const nb=document.querySelector(".navbtn");
if(nb)nb.addEventListener("click",()=>{const n=nb.closest(".mainnav");const o=n.classList.toggle("open");nb.setAttribute("aria-expanded",o)});
for(const d of document.querySelectorAll(".side details a"))d.addEventListener("click",()=>d.closest("details").open=false);

/* indice: paragrafo attivo */
const tl=[...document.querySelectorAll(".side > ol a")];
if(tl.length){const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)tl.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id))},{rootMargin:"-25% 0px -65% 0px"});tl.forEach(a=>{const x=document.getElementById(a.getAttribute("href").slice(1));if(x)io.observe(x)})}

/* ricerca nel sito */
const rq=$("rq"),rl=$("results");
if(rq&&rl&&window.IDX){
  const esc=t=>t.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const norm=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  const run=()=>{
    const q=rq.value.trim(),words=norm(q).split(/\s+/).filter(w=>w.length>1);
    history.replaceState(null,"",q?"?q="+encodeURIComponent(q):location.pathname);
    if(!words.length){rl.innerHTML="";$("rcount").textContent="";return}
    const hits=[];
    for(const p of IDX){const T=norm(p.t),X=norm(p.x);let sc=0;for(const w of words){if(!X.includes(w)&&!T.includes(w)){sc=-1;break}sc+=(T.includes(w)?10:0)+X.split(w).length-1}if(sc>0)hits.push([sc,p])}
    hits.sort((a,b)=>b[0]-a[0]);
    $("rcount").textContent=hits.length?hits.length+(hits.length===1?" pagina trovata":" pagine trovate"):"Nessuna pagina contiene tutte le parole cercate.";
    rl.innerHTML=hits.map(([,p])=>{const X=norm(p.x),i=Math.max(0,X.indexOf(words[0])-80);let snip=(i?"… ":"")+p.x.slice(i,i+220)+"…";snip=esc(snip);for(const w of words)snip=snip.replace(new RegExp("("+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","gi"),"<mark>$1</mark>");return `<li><small>${esc(p.s)}</small><h3><a href="${p.u}">${esc(p.t)}</a></h3><p>${snip}</p></li>`}).join("");
  };
  rq.value=new URLSearchParams(location.search).get("q")||"";
  rq.addEventListener("input",run);$("rform").addEventListener("submit",e=>{e.preventDefault();run()});run();
}

/* grafico arrivi (dati Solinas 1989, in Grilli e Zanotelli 2015) */
const s=$("chs");
if(s){
  const Y=[];for(let y=1960;y<=1987;y++)Y.push(y);
  const res=[24,38,77,105,130,148,185,231,282,333,383,439,479,521,558,596,633,670,725,768,814,878,950,1018,1067,1173,1245,1256];
  const tot=[152,337,529,572,625,688,716,770,937,1017,1081,1133,1120,1166,1175,1131,1164,1198,1208,1177,1190,1157,1168,1201,1229,1252,1256,1256];
  const arr=[28,26,48,29,8,26,16,44,59,50,35,38,22,29,23,15,36,30,25,22,29,35,47,46,23,55,44];
  const EV={1961:"Pietro Chironi sbarca a Talamone. La famiglia, ricordata come la prima sarda della zona, si stabilirà a Montalcino.",1962:"Arrivano i Cugusi da Fonni e Giovanni Cosseddu con sessanta pecore.",1964:"La legge 756 vieta nuovi contratti di mezzadria. A dicembre nasce la cooperativa di Contignano.",1966:"La vigilia di Natale Pietro Pitzeri scende alla stazione della Befa con 120 pecore.",1968:"L'anno di punta: 59 arrivi. Pasqua Carai arriva da Orune a Radicondoli, Gonario Cheri da Sarule a Vergelle.",1976:"L'Unità racconta le terre abbandonate occupate dai pastori sardi.",1980:"La Rai trasmette «Barbagia oltre il mare» e «Sardi in Toscana».",1983:"Nasce il circolo culturale sardo Peppino Mereu.",1987:"L'indagine Solinas conta 1.256 sardi in 340 famiglie, con oltre 100.000 pecore."};
  let sel=1968;const fig=s.closest(".fig");const bar=document.createElement("div");bar.className="evbar";
  bar.innerHTML=`<p class="evhint">Tocca un anno per leggere che cosa successe</p><div class="evbtns">${Object.keys(EV).map(y=>`<button type="button" data-y="${y}">${y}</button>`).join("")}</div><p class="evtxt" aria-live="polite"></p>`;
  fig.after(bar);const setEv=y=>{sel=+y;bar.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.y==y));bar.querySelector(".evtxt").innerHTML=`<b>${y}</b> ${EV[y]}`;draw()};
  bar.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>setEv(b.dataset.y)));
  const draw=()=>{
    const W=s.clientWidth,H=s.clientHeight;if(!W||!H)return;
    const narrow=W<520,L=narrow?40:52,R=narrow?10:24,T=30,B=28,gap=22;
    const h1=(H-T-B-gap)*.64,h2=(H-T-B-gap)-h1,y1b=T+h1,y2t=y1b+gap,y2b=y2t+h2;
    const n=Y.length,x=i=>L+(i+.5)*(W-L-R)/n,bw=Math.max(3,(W-L-R)/n*.62);
    const yA=v=>y1b-v/1300*h1,yB=v=>y2b-v/60*h2;
    let g="";
    for(const v of [0,400,800,1200])g+=`<line x1="${L}" x2="${W-R}" y1="${yA(v)}" y2="${yA(v)}" stroke="var(--line)"/><text x="${L-6}" y="${yA(v)+4}" text-anchor="end">${fmt(v)}</text>`;
    for(const v of [0,30,60])g+=`<line x1="${L}" x2="${W-R}" y1="${yB(v)}" y2="${yB(v)}" stroke="var(--line)"/><text x="${L-6}" y="${yB(v)+4}" text-anchor="end">${v}</text>`;
    const pT=tot.map((v,i)=>`${x(i)},${yA(v)}`).join(" "),pR=res.map((v,i)=>`${x(i)},${yA(v)}`).join(" ");
    g+=`<polygon points="${x(0)},${yA(0)} ${pT} ${x(n-1)},${yA(0)}" fill="var(--clay2)" opacity=".75"/>`;
    g+=`<polyline points="${pT}" fill="none" stroke="var(--earth)" stroke-width="1.5" stroke-dasharray="5 4"/>`;
    g+=`<polygon points="${x(0)},${yA(0)} ${pR} ${x(n-1)},${yA(0)}" fill="var(--earth)"/>`;
    arr.forEach((v,i)=>{g+=`<rect x="${x(i)-bw/2}" y="${yB(v)}" width="${bw}" height="${yB(0)-yB(v)}" fill="var(--red)" rx="1.5"><title>${Y[i]}: ${v} arrivi</title></rect>`});
    const step=narrow?10:5;
    Y.forEach((y,i)=>{if((y-1960)%step===0||y===1987)g+=`<text x="${x(i)}" y="${H-6}" text-anchor="middle">${y}</text>`});
    g+=`<text x="${L+4}" y="${T+12}" class="big">Popolazione di origine sarda</text><text x="${L+4}" y="${y2t+10}" class="big">Arrivi per anno</text>`;
    g+=`<text x="${x(8)}" y="${yB(59)-6}" text-anchor="middle" class="big">59</text><text x="${x(n-1)}" y="${yA(1256)-8}" text-anchor="end" class="big">1.256 nel 1987</text>`;
    if(!narrow)g+=`<line x1="${x(10)}" x2="${x(10)}" y1="${yA(tot[10])}" y2="${yA(res[10])}" stroke="var(--ink)"/><text x="${x(10)+8}" y="${(yA(tot[10])+yA(res[10]))/2+4}">${fmt(tot[10]-res[10])} passati e poi ripartiti</text>`;
    Object.keys(EV).forEach(y=>{const i=y-1960,on=+y===sel;g+=`<circle cx="${x(i)}" cy="10" r="${on?6:4}" fill="${on?"var(--ink)":"var(--yellow)"}" stroke="#fff" stroke-width="1.5" data-y="${y}" style="cursor:pointer"><title>${y}</title></circle>`;if(on)g+=`<line x1="${x(i)}" x2="${x(i)}" y1="16" y2="${y2b}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="3 3"/>`});
    s.innerHTML=g;s.querySelectorAll("circle[data-y]").forEach(c=>c.addEventListener("click",()=>setEv(c.dataset.y)));
  };
  setTimeout(()=>setEv(sel),0);
  const chartRo=new ResizeObserver(draw);chartRo.observe(s);
}

/* bibliografia: ricerca e filtri */
const q=$("q"),bib=$("bib");
if(q&&bib){
  let f="tutti";const items=[...bib.querySelectorAll("li[data-k]")],empty=$("bibempty");
  const run=()=>{const t=q.value.trim().toLowerCase();let n=0;for(const li of items){const ok=(f==="tutti"||li.dataset.k===f)&&(!t||li.textContent.toLowerCase().includes(t));li.hidden=!ok;if(ok)n++}empty.hidden=n>0};
  q.addEventListener("input",run);
  $("chips").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;f=b.dataset.f;for(const c of $("chips").children)c.setAttribute("aria-pressed",c===b);run()});
}
}

/* mappa interattiva dei comuni */
document.querySelectorAll(".imap").forEach(fig=>{const md=fig.querySelector(".mapdata"),box=fig.querySelector(".mapinfo");if(!md||!box)return;
const D=JSON.parse(md.textContent);const esc=t=>t.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const show=n=>{const d=D[n];if(!d)return;fig.querySelectorAll("[data-p].on").forEach(e=>e.classList.remove("on"));fig.querySelectorAll("circle[data-p]:not(.hit)").forEach(e=>{if(e.dataset.p===n)e.classList.add("on")});
box.innerHTML=`<h3>${esc(n)}</h3><p>${esc(d[0])}</p><ul>${d[1].map(([t,u])=>`<li><a href="${u}">${esc(t)}</a></li>`).join("")}</ul>`};
fig.querySelectorAll("[data-p]").forEach(c=>{c.addEventListener("click",()=>show(c.dataset.p));c.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();show(c.dataset.p)}})})});
{const dk=document.querySelector(".dyk");if(dk){const F=JSON.parse(dk.querySelector(".dykdata").textContent),p=dk.querySelector(".dyk-t"),b=dk.querySelector("button");let k=+dk.dataset.i;
b.hidden=false;b.addEventListener("click",()=>{k=(k+1)%F.length;const[t,u,l]=F[k];p.innerHTML="";p.append(t+" ");const a=document.createElement("a");a.href=u;a.textContent=l;p.append(a)})}}
/* viaggio tappa per tappa */
{const J=document.querySelector(".journey");if(J){const steps=[...J.querySelectorAll(".step")];const set=k=>{J.querySelectorAll(".st").forEach(g=>g.classList.toggle("on",+g.dataset.s===k));J.querySelectorAll(".st").forEach(g=>g.classList.toggle("done",+g.dataset.s<k));J.querySelectorAll(".seg").forEach(p=>p.classList.toggle("done",+p.dataset.s<=k));steps.forEach(s=>s.classList.toggle("on",+s.dataset.s===k))};
set(0);const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)set(+e.target.dataset.s)})},{rootMargin:"-45% 0px -45% 0px"});steps.forEach(s=>io.observe(s))}}
/* mappa del tempo */
document.querySelectorAll(".tmap").forEach(F=>{const ev=JSON.parse(F.querySelector(".tdata").textContent),R=F.querySelector("input"),Y=F.querySelector(".tyear"),I=F.querySelector(".tinfo"),B=F.querySelector(".tplay"),G=[...F.querySelectorAll(".tev")];
const yrs=[...new Set(ev.map(e=>e.y))];let timer=null;
const show=v=>{const ys=yrs.filter(y=>y<=v),cur=ys.length?ys[ys.length-1]:null;Y.textContent=v;
G.forEach(g=>{const a=g.dataset.ys.split(" ").map(Number);g.classList.toggle("now",cur!==null&&a.includes(cur));g.classList.toggle("past",a.some(y=>y<=v)&&!a.includes(cur))});
I.textContent="";if(cur===null)return;const h=document.createElement("p");h.className="ty";h.textContent=cur===v?String(cur):`${v}: l'ultimo evento è del ${cur}`;I.append(h);
ev.filter(e=>e.y===cur).forEach(e=>{const p=document.createElement("p"),b=document.createElement("b"),a=document.createElement("a");b.textContent=e.p+". ";a.href=e.l;a.textContent="Approfondisci";p.append(b,e.t+" ",a);I.append(p)})};
const stop=()=>{clearInterval(timer);timer=null;B.textContent="▶";B.setAttribute("aria-label","Avvia la sequenza")};
R.addEventListener("input",()=>{stop();show(+R.value)});
B.addEventListener("click",()=>{if(timer){stop();return}let k=yrs.indexOf(yrs.find(y=>y>+R.value));if(k<0)k=0;B.textContent="❚❚";B.setAttribute("aria-label","Ferma la sequenza");
const step=()=>{R.value=yrs[k];show(yrs[k]);k++;if(k>=yrs.length)stop()};step();timer=setInterval(step,1600)});
show(+R.value)});
