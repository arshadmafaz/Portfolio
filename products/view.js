const root=document.getElementById('content'),current=catalogue.find(p=>p.id===new URLSearchParams(location.search).get('product'));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const preview=p=>['projectm360','procureiq'].includes(p.id)?`<a class="preview" href="${p.id==='projectm360'?'/projectm360/wbs-3-4.html':'/procureiq.html'}"><img src="/products/${p.id}.jpg" alt="${p.id==='projectm360'?'WBS preparation in the interactive guide':'Supplier comparison in the procurement case study'}"></a>`:'';
const href=p=>'/products/?product='+encodeURIComponent(p.id);
const mark=p=>`<span class="mark" aria-hidden="true">${p.id==='projectm360'?'<img src="/projectm360/projectm360-check.jpg" alt="">':`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${p.icon}"/></svg>`}</span>`;
function card(p){return `<article class="card" style="--accent:${p.color}">
<div class="lockup">${mark(p)}<div><small>${esc(p.category)}</small><h2><a href="${href(p)}">${esc(p.name)}</a></h2></div></div>
<h3>${esc(p.caption)}</h3><p>${esc(p.intro)}</p>
<a href="${href(p)}#example" class="mini"><small>Interactive example ↗</small><b>${esc(p.sample)}</b><div class="track"><i></i><i></i><i></i></div></a>
<div class="buttons"><a href="${href(p)}">Explore product →</a><a href="${p.id==='projectm360'?'/projectm360/':href(p)+'#docs'}">Documentation</a></div></article>`}
function list(){
 root.innerHTML=`<section class="intro"><span class="eyebrow">Arshad Hussain · Technology portfolio</span><h1>Products &amp; Solutions</h1><p>Explore tools for managing projects, training teams and making commercial decisions. Each product includes a short example and a guide you can use without signing in.</p></section>
 <div class="between tools"><div class="filters"></div><input type="search" placeholder="Search products or tasks" aria-label="Search products or tasks"></div><div id="cards" class="grid" aria-live="polite"></div>`;
 const search=root.querySelector('input'),filters=root.querySelector('.filters'),cards=document.getElementById('cards');
 let active='All';
 function draw(){const query=search.value.trim().toLowerCase();const shown=catalogue.filter(p=>(active==='All'||p.category===active)&&[p.name,p.category,p.caption,p.intro,p.sample,...p.steps.flat()].join(' ').toLowerCase().includes(query));
 cards.innerHTML=shown.map(card).join('')||'<p>No matches. Try another category or search term.</p>';
 for(const b of filters.children)b.setAttribute('aria-pressed',b.dataset.category===active)}
 for(const cat of new Set(['All',...catalogue.map(p=>p.category)])){const b=document.createElement('button');b.dataset.category=cat;b.textContent=cat==='All'?'All ('+catalogue.length+')':cat;b.onclick=()=>{active=cat;draw()};filters.append(b)}
 search.oninput=draw;draw()
}
function page(p){
 document.title=p.name+' | Products & Solutions | Arshad Hussain';
 root.className='page';root.style.setProperty('--accent',p.color);
 root.innerHTML=`<div class="trail"><a href="/products/">← All products</a></div>
 <section class="intro"><div class="lockup">${mark(p)}<h1>${esc(p.name)}</h1></div><h2>${esc(p.caption)}</h2><p>${esc(p.intro)}</p>
 <div class="buttons">${(p.links||[]).map(([t,u])=>`<a class="btn" href="${esc(u)}">${esc(t)} ↗</a>`).join('')}<a class="btn primary" href="/#contact">Request a demo →</a></div></section>
 <div class="split"><section class="panel" id="example"><span class="eyebrow">Interactive example · Sample data</span><h2>${esc(p.sample)}</h2><div class="tabs">${p.steps.map(([h],i)=>`<button>0${i+1} &nbsp; ${esc(h)}</button>`).join('')}</div>
 <div class="example" aria-live="polite"></div><div class="buttons"><button id="previous">← Previous</button><button class="primary" id="next">Next →</button></div></section>
 <section class="panel" id="docs"><span class="eyebrow">Documentation hub</span><h2>${esc(p.name)} guide</h2><p>Use these checkpoints to review the workflow.</p>
 ${p.steps.map(([h,v,g],j)=>`<details><summary>${esc(h)}</summary><p>${esc(g)}</p><p><b>Review question</b><br>${esc(reviews[p.id][j])}</p></details>`).join('')}
 ${preview(p)}<div class="history"><h3>Documentation history</h3>${p.history.map(([v,t])=>`<p><strong>v${esc(v)}</strong> · ${esc(t)}</p>`).join('')}</div>
 ${p.id==='projectm360'?'<a href="/projectm360/#versions">All guide downloads →</a>':''}
 <div class="buttons"><button id="print">Print guide / Save PDF</button></div></section></div>`;
 const tabs=root.querySelectorAll('.tabs button'),prev=document.getElementById('previous'),next=document.getElementById('next');let i=0;
 function show(j){i=j;tabs.forEach((b,k)=>b.setAttribute('aria-pressed',i===k));prev.disabled=i===0;next.textContent=i===tabs.length-1?'Restart example':'Next →';
 root.querySelector('.example').innerHTML='<h3>'+esc(p.steps[i][1])+'</h3><p>'+esc(p.steps[i][2])+'</p>'}
 tabs.forEach((b,j)=>b.onclick=()=>show(j));prev.onclick=()=>show(Math.max(0,i-1));next.onclick=()=>show((i+1)%tabs.length);show(0);
 document.getElementById('print').onclick=()=>{root.querySelectorAll('details').forEach(x=>x.open=true);window.print()};
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
if(current)page(current);else list();
