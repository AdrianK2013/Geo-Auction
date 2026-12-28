// Task 1-5 design checks: the atlas-catalogue look on every screen, at laptop, side-pane and phone widths
const {chromium,open,check,done,prove}=require('./lib');
const css=(p,sel,prop)=>p.evaluate(([s,pr])=>{const e=document.querySelector(s);return e?getComputedStyle(e)[pr]:null},[sel,prop]);
const rect=(p,sel)=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height,b:r.bottom,r:r.right}},sel);
const noOverflow=p=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
(async()=>{const b=await chromium.launch();
 for(const [W,H] of [[1280,820],[720,900],[390,820]]){
  const p=await open(b,W,H);const t=`@${W}`;
  // Task 1: tokens and type
  check(`neon night background ${t}`,(await css(p,'body','backgroundColor'))==='rgb(20, 0, 31)',await css(p,'body','backgroundColor'));
  check(`text font is Chakra Petch ${t}`,/Chakra Petch/.test(await css(p,'body','fontFamily')),await css(p,'body','fontFamily'));
  check(`headline in Anton ${t}`,/Anton/.test(await css(p,'h1','fontFamily')),await css(p,'h1','fontFamily'));
  const bw=await p.evaluate(()=>[...document.querySelectorAll('.btn')].map(e=>parseFloat(getComputedStyle(e).borderTopWidth)));
  check(`no thick cartoon outlines on buttons ${t}`,bw.every(x=>x<=1.5),bw);
  const sh=await p.evaluate(()=>[...document.querySelectorAll('.btn,.panel')].map(e=>getComputedStyle(e).boxShadow).filter(s=>/rgb\(12, 26, 75\)/.test(s)));
  check(`no hard navy offset shadows ${t}`,sh.length===0,sh.slice(0,2));
  check(`no idle animations ${t}`,(await p.evaluate(()=>[...document.querySelectorAll('*')].filter(e=>{const a=getComputedStyle(e).animationName;return a&&a!=='none'&&/nudge|bob|wob/.test(a)}).length))===0);
  // Task 2: home
  const map=await rect(p,'#map');check(`home map is large ${t}`,map&&map.h>=(W<600?220:340),map);
  const cap=await rect(p,'#ticker'),ttl=await rect(p,'.hero h1');check(`sample ticker sits under the title ${t}`,cap&&ttl&&cap.y>=ttl.b-1,{cap,ttl});
  check(`record row exists ${t}`,!!(await rect(p,'.record')));
  check(`no sideways scroll on home ${t}`,await noOverflow(p));
  await p.screenshot({path:`/tmp/ga_home_${W}.png`,fullPage:true});
  // Task 3: game screens
  await p.click('[data-solo=Rookie]');await p.waitForTimeout(400);
  check(`lot rule in Anton ${t}`,/Anton/.test(await css(p,'.lot h2','fontFamily')),await css(p,'.lot h2','fontFamily'));
  const pads=await p.evaluate(()=>[...document.querySelectorAll('.pad')].map(e=>{const r=e.getBoundingClientRect(),m=document.getElementById('map').getBoundingClientRect();return [Math.round(r.top),Math.round(r.left),r.left>=m.left&&r.right<=m.right&&r.top>=m.top&&r.bottom<=m.bottom]}));
  check(`players sit in a tower on the map ${t}`,pads.every(q=>q[2])&&(W>720?Math.max(...pads.map(q=>q[1]))-Math.min(...pads.map(q=>q[1]))<=16:Math.max(...pads.map(q=>q[0]))-Math.min(...pads.map(q=>q[0]))<=4),pads);
  await p.screenshot({path:`/tmp/ga_bid_${W}.png`});
  await prove(p);await p.waitForTimeout(400);await p.screenshot({path:`/tmp/ga_prove_${W}.png`});
  const fold=await rect(p,'[data-act=fold]'),inp=await rect(p,'#q');check(`"I can't" sits with the answer box ${t}`,fold&&inp&&Math.abs((fold.y+fold.h/2)-(inp.y+inp.h/2))<30||(fold&&inp&&fold.y>inp.b),{fold,inp});
  await p.click('[data-act=fold]');await p.waitForTimeout(2400);
  await p.screenshot({path:`/tmp/ga_result_${W}.png`});
  const nx=await rect(p,'[data-act=next],[data-act=again]');check(`Next button fully on screen ${t}`,nx&&nx.b<=H&&nx.y>=0,nx);
  const list=await p.evaluate(()=>{const l=document.querySelector('.scrolly');if(!l)return null;const n=document.querySelector('[data-act=next],[data-act=again]').getBoundingClientRect(),r=l.getBoundingClientRect();return{overlap:r.bottom>n.top+1&&r.top<n.bottom,scroll:getComputedStyle(l).overflowY}});
  check(`missed list does not run under the button ${t}`,!list||!list.overlap,list);
  check(`no sideways scroll in game ${t}`,await noOverflow(p));
  // Task 4: map palette (sea colour behind land)
  const sea=await p.evaluate(()=>getComputedStyle(document.getElementById('stage')).backgroundColor);check(`map floats on the neon stage ${t}`,sea==='rgba(0, 0, 0, 0)',sea);
  // Task 5: settings
  await p.click('#gear');await p.waitForTimeout(200);await p.screenshot({path:`/tmp/ga_settings_${W}.png`,fullPage:true});
  check(`settings panel is not cartoon ${t}`,parseFloat(await css(p,'.set','borderTopWidth'))<=1.5);
  check(`no errors ${t}`,p.errs.length===0,p.errs);await p.close()}
 await b.close();done()})();
