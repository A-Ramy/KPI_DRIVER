const { chromium } = require('playwright'); const fs=require('fs');
const AXE=fs.readFileSync(__dirname+'/node_modules/axe-core/axe.min.js','utf8');
const pages=['/','/services','/services/crm','/services/ai-suite','/services/ai-agent','/our-team','/contact-us','/book-discovery-call','/thank-you','/blog','/blog-category/kpis-performance','/post/lead-manager-vs-acquisition-manager','/policies/privacy-policy','/no-such-page-kd'];
(async()=>{const b=await chromium.launch(); const agg={};
for (const lang of ['','/es']) for (const theme of ['dark','light']) for (const w of [1440,390]) for (const pg of pages){
  const ctx=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});
  await ctx.addInitScript(t=>{try{localStorage.setItem('kd-theme',t);sessionStorage.setItem('kd-intro-seen','1')}catch(e){}},theme);
  const p=await ctx.newPage(); const url=(process.argv[2]||'https://www.kpidriver.com')+(lang+(pg==='/'&&lang?'':pg))+'?nointro';
  try{ await p.goto(url,{waitUntil:'load'}); await p.waitForTimeout(2500);
    await p.addScriptTag({content:AXE});
    const res=await p.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}});return r.violations.map(v=>({id:v.id,impact:v.impact,help:v.help,nodes:v.nodes.map(n=>({t:n.target.join(' '),h:n.html.slice(0,140),s:(n.failureSummary||'').slice(0,160)}))}))});
    for(const v of res){const k=v.id; agg[k]=agg[k]||{impact:v.impact,help:v.help,count:0,where:{}}; agg[k].count+=v.nodes.length; for(const n of v.nodes){const key=n.t+' | '+n.h; agg[k].where[key]=agg[k].where[key]||{n:0,ex:url+' '+theme+' '+w,s:n.s}; agg[k].where[key].n++;}}
  }catch(e){console.log('ERR',url,e.message)}
  await ctx.close();}
fs.writeFileSync(process.argv[3]||'axe.json',JSON.stringify(agg,null,1));
for(const [k,v] of Object.entries(agg)){console.log(`\n== ${k} [${v.impact}] ${v.help} — ${v.count} hits, ${Object.keys(v.where).length} distinct`); Object.entries(v.where).slice(0,6).forEach(([w,o])=>console.log('   ',o.n,'x',w.slice(0,200),'\n       e.g.',o.ex,'|',o.s.replace(/\n/g,' ').slice(0,150)));}
await b.close();})();
