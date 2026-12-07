export const day = i => new Date(Date.UTC(2025,0,1+i)).toISOString().slice(0,10);
export function generate(seed=8102025){
 let s=seed>>>0;const random=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
 const cows=Array.from({length:8},(_,i)=>({id:`C${i+1}`,name:['Acacia','Clover','Daisy','Fern','Hazel','Iris','Jasmine','Laurel'][i],dryStart:25+i*39,dryEnd:74+i*39,base:13.5+i*.28}));
 const products=['Dairy meal','Hay','Mineral lick','Calf pellets','Silage','Molasses','Salt','Milking liners','Udder wash','Gloves','Disinfectant','Bedding'].map((name,i)=>({id:`P${i+1}`,name,unit:i<7?'kg':'pack'}));
 const milk=[],distribution=[],deliveries=[],expenses=[],events=[],alerts=[];
 for(let i=0;i<365;i++){
  for(const [cidx,c] of cows.entries())for(const session of ['AM','PM']){
   const dry=i>=c.dryStart&&i<c.dryEnd, dim=(i-c.dryEnd+365)%365;
   const recovery=Math.abs(i-(160+cidx*9));
   const litres=dry?0:Math.round(Math.max(0,c.base*(1+.07*Math.sin(i/365*2*Math.PI))*(1-.0005*dim)*(recovery<12?.7+.3*recovery/12:1)*(session==='AM'?.56:.44)*(.95+random()*.1))*10);
   milk.push({date:day(i),cow:c.id,session,value:!dry&&random()<.002?null:litres,status:dry?'dry':'lactating'});
  }
  const total=milk.slice(-16).reduce((n,r)=>n+(r.value??0),0);
  distribution.push({date:day(i),sold:Math.round(total*.88),home:Math.round(total*.07),calves:Math.round(total*.05)+(i%37===0?10:0)});
  if(i%7===0)events.push({date:day(i),text:['Water trough inspected','Fodder quality reviewed','Routine herd observation','Milking equipment cleaned'][i%4],cow:null});
  if(i%4===0){const p=products[deliveries.length%12];deliveries.push({id:`D${i}`,date:day(i),product:p.id,quantity:25+Math.floor(random()*60),price:Math.round((38+products.indexOf(p)*4)*(1+i/365*.15)),status:i%28===0?'draft':'confirmed',supplier:`Fictional Supplier ${1+i%3}`})}
  if(i%2===0||i%13===0){const n=expenses.length;const items=n%3===0?[{label:'Casual labour',workers:2,rate:550,amount:1100},{label:'Fuel',amount:450}]:[{label:['Fuel','Oil','Miscellaneous'][n%3],amount:200+Math.floor(random()*1800)}];expenses.push({id:`E${i}`,date:day(i),items,status:n%29===0?'void':'active',audit:[{date:day(i),action:'created',reason:'Fictional initial entry'},...(n%29===0?[{date:day(i),action:'void',reason:'Fictional duplicate entry'}]:[])]})}
 }
 for(const c of cows){events.push({date:day(c.dryStart),cow:c.id,text:'Dry period starts'},{date:day(c.dryEnd),cow:c.id,text:'Calving; lactation resumes'})}
 alerts.push({product:'P3',date:'2025-12-24',text:'Mineral lick flagged running low — stock review required'});
 return {schema:1,seed,cows,products,milk,distribution,deliveries,expenses,events:events.sort((a,b)=>a.date.localeCompare(b.date)),alerts};
}
export function bounds(date,period){
 const d=new Date(date+'T00:00:00Z');if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==date)throw Error('Invalid date');
 if(period==='weekly'){d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);const end=new Date(d);end.setUTCDate(end.getUTCDate()+6);return [d.toISOString().slice(0,10),end.toISOString().slice(0,10)]}
 if(period==='monthly')return [date.slice(0,7)+'-01',new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).toISOString().slice(0,10)];
 if(period==='annual')return [date.slice(0,4)+'-01-01',date.slice(0,4)+'-12-31'];
 if(period!=='daily')throw Error('Invalid period');return [date,date];
}
export function report(data,start,end){
 const within=r=>r.date>=start&&r.date<=end,rows=data.milk.filter(within),active=data.expenses.filter(r=>within(r)&&r.status==='active');
 const linked=new Set(active.map(r=>r.deliveryId).filter(Boolean));const purchases=data.deliveries.filter(r=>within(r)&&r.status==='confirmed'&&!linked.has(r.id));
 const total=rows.reduce((n,r)=>n+(r.value??0),0),general=active.reduce((n,r)=>n+r.items.reduce((s,x)=>s+x.amount,0),0),supplies=purchases.reduce((n,r)=>n+r.quantity*r.price,0);
 const days=new Map(),cowStats=new Map(data.cows.map(c=>[c.id,{active:0,count:0,total:0,missing:false}]));
 for(const row of rows){
  let date=days.get(row.date);if(!date){date={date:row.date,total:0,count:0,complete:true};days.set(row.date,date)}
  date.total+=row.value??0;date.count++;if(row.value===null)date.complete=false;
  const cow=cowStats.get(row.cow);if(cow&&row.status==='lactating'){cow.active++;if(row.value===null)cow.missing=true;else{cow.count++;cow.total+=row.value}}
 }
 const daily=Array.from(days.values(),({count,...date})=>({...date,complete:date.complete&&count===data.cows.length*2}));
 const distribution=data.distribution.filter(within).reduce((n,r)=>n+r.sold+r.home+r.calves,0);
 const performance=data.cows.map(c=>{const stats=cowStats.get(c.id),average=stats.count?stats.total/stats.count*2:null;return {...c,total:stats.total,average,classification:!stats.active?'Dry':stats.missing?'Incomplete':average>=13?'Steady':'Review'}});
 return {total,general,supplies,expenditure:general+supplies,daily,performance,missing:rows.filter(r=>r.value===null).length,difference:total-distribution,active,purchases};
}

// Stock is projected from dated fictional events. Null opening means pending, zero is recorded.
export function projectStock(products,events,start,end){
 return products.map(product=>{
  const rows=events.filter(e=>e.product===product.id&&e.date<=end).sort((a,b)=>a.date.localeCompare(b.date));
  const opening=rows.find(e=>e.type==='opening');
  if(!opening)return {product:product.name,productId:product.id,unit:product.unit,balance:null,received:0,issued:0,opening:null};
  const received=rows.filter(e=>e.type==='delivery'&&e.date>=start&&e.date>opening.date).reduce((n,e)=>n+e.quantity*e.kgPerUnit,0);
  const issued=rows.filter(e=>e.type==='issue'&&e.date>=start&&e.date>opening.date).reduce((n,e)=>n+e.quantity,0);
  const balance=rows.filter(e=>e.date>opening.date).reduce((n,e)=>n+(e.type==='delivery'?e.quantity*e.kgPerUnit:e.type==='issue'?-e.quantity:0),opening.quantity);
  return {product:product.name,productId:product.id,unit:product.unit,balance,received,issued,opening:opening.quantity};
 });
}
