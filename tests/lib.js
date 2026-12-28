// shared page helpers: serves index.html from a fake origin with the real fonts, so screenshots match production
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const F='/home/claude/fonts/node_modules/';
const b64=p=>fs.readFileSync(F+p).toString('base64');
const fr=fs.readdirSync(F+'@fontsource-variable/fraunces/files').find(f=>/^fraunces-latin-opsz-normal/.test(f))||'fraunces-latin-opsz-normal.woff2';
let css=`@font-face{font-family:"Fraunces";font-weight:100 900;src:url(data:font/woff2;base64,${b64('@fontsource-variable/fraunces/files/'+fr)})}`;
for(const w of [400,500,600,700])css+=`@font-face{font-family:"Instrument Sans";font-weight:${w};src:url(data:font/woff2;base64,${b64(`@fontsource/instrument-sans/files/instrument-sans-latin-${w}-normal.woff2`)})}`;
const HTML=path.join(__dirname,'..','index.html');
async function open(b,w,h,{ctx,mock}={}){const c=ctx||await b.newContext({viewport:{width:w,height:h}});const p=await c.newPage();p.errs=[];
 p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_|Failed to load resource/.test(m.text()))p.errs.push(m.text())});
 await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:css}));
 if(mock){await p.route('https://fake.test/**',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><html><body></body></html>'}));await p.goto('https://fake.test/');await p.evaluate(fs.readFileSync(path.join(__dirname,'mock.js'),'utf8'));await p.setContent(fs.readFileSync(HTML,'utf8'),{waitUntil:'domcontentloaded'})}
 else{await p.route('https://fake.test/**',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync(HTML,'utf8')}));await p.goto('https://fake.test/')}
 await p.waitForTimeout(700);return p}
let fails=0;const check=(name,ok,detail)=>{console.log((ok?'PASS ':'FAIL ')+name+(ok?'':'  -> '+JSON.stringify(detail)));if(!ok)fails++};
const done=()=>{console.log(fails?`${fails} failed`:'all passed');process.exit(fails?1:0)};
const prove=p=>p.evaluate(()=>{clearT();S.bid=3;S.holder=0;S.turn=1;act(1,{t:'prove'})});
module.exports={chromium,open,check,done,prove};
