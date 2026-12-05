import {server} from './serve.mjs';
import {chromium} from 'playwright-core';
const conditions={viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true};
const executablePath=process.env.CHROME_PATH || (process.platform==='darwin'?'/Applications/Brave Browser.app/Contents/MacOS/Brave Browser':chromium.executablePath());
const browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox']});
const runs=[];
try{
 for(let index=0;index<3;index++){
  const context=await browser.newContext(conditions),page=await context.newPage(),cdp=await context.newCDPSession(page);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await cdp.send('Network.enable');await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
  await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:93750});
  await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
  await page.addInitScript(()=>{
   window.metrics={lcp:0,cls:0};
   new PerformanceObserver(list=>list.getEntries().forEach(entry=>{metrics.lcp=entry.startTime;metrics.element=entry.element?.tagName})).observe({type:'largest-contentful-paint',buffered:true});
   new PerformanceObserver(list=>list.getEntries().forEach(entry=>{if(!entry.hadRecentInput)metrics.cls+=entry.value})).observe({type:'layout-shift',buffered:true});
  });
  await page.goto('http://127.0.0.1:8766');
  await page.waitForFunction(()=>document.documentElement.dataset.ready==='true');
  await page.waitForTimeout(1000);
  const initial=await page.evaluate(()=>({
   ...metrics,
   bytes:performance.getEntriesByType('resource').reduce((n,r)=>n+r.transferSize,performance.getEntriesByType('navigation')[0].transferSize),
   resources:performance.getEntriesByType('resource').map(r=>({name:new URL(r.name).pathname,start:r.startTime,end:r.responseEnd,bytes:r.transferSize}))
  }));
  await page.getByRole('button',{name:'Reports',exact:true}).click();
  await page.waitForFunction(()=>document.querySelector('#title').textContent==='Reports');
  const annualCalculationAndDomMs=await page.evaluate(async()=>{
   const start=performance.now();
   document.querySelector('#period').value='annual';document.querySelector('#period').dispatchEvent(new Event('change'));
   await new Promise(requestAnimationFrame);
   if(document.querySelectorAll('#content section.card:last-child .row').length!==365)throw Error('Annual daily rows did not render');
   return performance.now()-start;
  });
  runs.push({initial,annualCalculationAndDomMs,errors});await context.close();
 }
 const median=values=>values.slice().sort((a,b)=>a-b)[1];
 const medians={lcp:median(runs.map(r=>r.initial.lcp)),cls:median(runs.map(r=>r.initial.cls)),bytes:median(runs.map(r=>r.initial.bytes)),annualCalculationAndDomMs:median(runs.map(r=>r.annualCalculationAndDomMs))};
 const passed=medians.lcp<=2500&&medians.cls<=.1&&medians.bytes<=1500000&&medians.annualCalculationAndDomMs<=1000&&runs.every(r=>!r.errors.length);
 console.log(JSON.stringify({browser:await browser.version(),conditions:'Headless Brave/Chrome, three fresh browser contexts, cold cache, 390x844, DPR1, 4x CPU slowdown, 1.6Mbps down, 150ms latency, local HTTP without compression; annual report after full-year data loads',runs,medians,passed},null,2));
 if(!passed)process.exitCode=1;
}finally{await browser.close();server.close()}
