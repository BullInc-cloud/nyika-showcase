import {generate,report} from '../model.mjs';
import {mkdir,writeFile,copyFile,rm} from 'node:fs/promises';
const d=generate();await mkdir('data',{recursive:true});
await writeFile('data/farm.json',JSON.stringify(d));
const overview={...d,annualRecorded:d.milk.reduce((n,r)=>n+(r.value??0),0)};
for(const key of ['milk','distribution','deliveries','expenses','events'])overview[key]=d[key].filter(r=>r.date>='2025-12-01');
await writeFile('data/overview.json',JSON.stringify(overview));
await rm('dist',{recursive:true,force:true});await mkdir('dist/assets',{recursive:true});await mkdir('dist/data',{recursive:true});
for(const f of ['index.html','app.mjs','model.mjs','capabilities.json','assets/nyika-logo.png','data/farm.json','data/overview.json','data/stock.json'])await copyFile(f,'dist/'+f);
console.log(JSON.stringify({cows:d.cows.length,readings:d.milk.length,deliveries:d.deliveries.length,expenses:d.expenses.length,events:d.events.length,litres:d.milk.reduce((n,r)=>n+(r.value??0),0)/10}));

const r=report(d,'2025-12-01','2025-12-31');
const k=(label,value,note)=>`<section class="card metric"><small>${label}</small><strong>${value}</strong><em>${note}</em></section>`;
const n=v=>v.toLocaleString('en-KE',{maximumFractionDigits:1});
const max=Math.max(...r.daily.map(x=>x.total));
const initial=`<p>2025-12-01 to 2025-12-31 · ${r.daily.filter(x=>x.complete).length}/31 recorded days complete.</p><div class="grid">${k('Recorded milk',n(r.total/10)+' L',r.missing+' missing readings; totals are observed only')}${k('Adult herd','8','Historical dry periods retained')}${k('Annual recorded milk',n(overview.annualRecorded/10)+' L','Full calendar year 2025')}${k('Recorded expenditure','KES '+n(r.expenditure),'General expenses + confirmed supplies')}<section class="card wide"><h2 class="section-title">Production through the period</h2><svg class="chart" viewBox="0 0 600 205" role="img" aria-label="December daily milk production in litres"><polyline fill="none" stroke="#347d55" stroke-width="3" points="${r.daily.map((x,i)=>`${10+i/30*580},${185-x.total/max*150}`).join(' ')}"/><text x="8" y="202">2025-12-01</text><text x="480" y="202">2025-12-31</text></svg><small>Litres per day</small></section><section class="card"><h2 class="section-title">Farm attention</h2><div class="alert">Mineral lick flagged running low — stock review required<br><small>First flagged 2025-12-24</small></div></section>${k('General expenses','KES '+n(r.general),'Voids excluded')}${k('Confirmed supplies','KES '+n(r.supplies),'Drafts excluded')}${k('Distribution difference',n(r.difference/10)+' L','Signed: recorded minus sold, home and calves')}</div>`;
let html=await (await import('node:fs/promises')).readFile('dist/index.html','utf8');html=html.replace('id="content" aria-live="polite">Loading fictional records…','id="content" data-prerender="true" aria-live="polite">'+initial);html=html.replace('Management overview</h1>','Overview</h1>').replace('<nav id="nav" aria-label="Main navigation"></nav>',`<nav id="nav" aria-label="Main navigation">${['Overview','Record milk','Reports','Cow trends','Farm Supplies','Farm Expenses','Farm Updates','Planned'].map(p=>`<button class="${p==='Overview'?'active':''}" data-page="${p}">${p}</button>`).join('')}</nav>`);await writeFile('dist/index.html',html);
