import { chromium } from '@playwright/test';
const b=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try {
for(const [width,height] of [[1440,900],[1366,768],[1280,720],[390,844]]) {
 const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce'});
 await p.goto('http://127.0.0.1:4174/engineering/');
 await p.evaluate(()=>document.fonts.ready);
 for(const id of ['vista','pipeline','websites']) {
 await p.locator(`.engineering-index-links a[href="#${id}"]`).click();
 await p.waitForTimeout(150);
 const box=await p.locator(`#${id}`).boundingBox();
 const header=await p.locator('.site-header').boundingBox();
 console.log({width,height,id,top:Math.round(box.y),sectionHeight:Math.round(box.height),available:height-header.height,flush:Math.abs(box.y-header.height)<2});
 if(Math.abs(box.y-header.height)>2) throw Error('Anchor not flush');
 if(id==='websites'&&width===1440) console.log(await p.locator('#websites').evaluate(e=>[...e.querySelectorAll('.engineering-chapter,.gallery-intro,.project-window,.gallery-caption,.project-screen')].map(n=>({class:n.className,height:n.getBoundingClientRect().height}))));
 }
 if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) throw Error('Overflow');
 if(width===1440) {await p.goto('http://127.0.0.1:4174/engineering/#vista'); await p.locator('#vista img').evaluateAll(async imgs=>Promise.all(imgs.map(i=>i.decode().catch(()=>{}))));await p.screenshot({path:'screenshots/engineering-review/vista-viewport.png'});}
 await p.close();
}
} finally {await b.close();}
