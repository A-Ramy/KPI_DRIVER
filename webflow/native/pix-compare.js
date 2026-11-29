const { chromium } = require('playwright');
const pages=['/','/services/crm','/services/ai-suite','/contact-us','/post/lead-manager-vs-acquisition-manager','/es'];
(async()=>{const b=await chromium.launch();const out=[];
for (const theme of ['dark','light']) for (const w of [1440,390]) for (const pg of pages){
  const shots=[];
  for (const host of ['https://www.kpidriver.com','https://kpidriver.webflow.io']){
    const ctx=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce'});
    await ctx.addInitScript(t=>{try{localStorage.setItem('kd-theme',t);sessionStorage.setItem('kd-intro-seen','1')}catch(e){}},theme);
    const p=await ctx.newPage(); await p.goto(host+pg+'?nointro&v='+Date.now(),{waitUntil:'load'}); await p.waitForTimeout(1500);
    // computed tokens + screenshot of first 3 screens
    const tok=await p.evaluate(()=>{const s=getComputedStyle(document.documentElement);return ['--ink','--text','--blue','--font-body','--step-3','--maxw'].map(k=>s.getPropertyValue(k).trim()).join('|')});
    shots.push({tok,img:await p.screenshot({clip:{x:0,y:0,width:w,height:2700},fullPage:true})}); await ctx.close();}
  const same=Buffer.compare(shots[0].img,shots[1].img)===0;
  out.push([theme,w,pg,same,shots[0].tok===shots[1].tok]);
  console.log(theme,w,pg,'pixels identical:',same,'tokens equal:',shots[0].tok===shots[1].tok, same?'':shots[0].tok+' || '+shots[1].tok);
}
await b.close();})();
