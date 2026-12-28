// regressions from the whole-branch review
const {chromium,open,check,done,prove}=require('./lib');
const fourPlayers=p=>p.evaluate(()=>{NET=null;view="play";S=null;S0=null;mountPlay();startGame([{k:"host",name:"Player",by:null},{k:"b1",name:"Rookie",bot:"Rookie"},{k:"b2",name:"Dealer",bot:"Dealer"},{k:"b3",name:"Shark",bot:"Shark"}]);clearT()});
(async()=>{const b=await chromium.launch();
 // 1. Next lot stays on screen on short phones even with a long missed list
 for(const [W,H] of [[390,664],[375,667]]){const p=await open(b,W,H);await p.click('#learn');await p.waitForTimeout(200);
  await p.evaluate(()=>{const L=lots();let i=L.findIndex(x=>x.c>=80);clearT();S.rule=i;S.bid=3;S.holder=0;S.turn=1;act(1,{t:'prove'})});await p.waitForTimeout(200);await p.click('[data-act=fold]');await p.waitForTimeout(900);
  const r=await p.evaluate(()=>{const e=document.querySelector('[data-act=next]').getBoundingClientRect();return{top:e.top,bottom:e.bottom,vh:innerHeight}});
  check(`Next lot visible without scrolling @${W}x${H}`,r.bottom<=r.vh&&r.top>=0,r);await p.close()}
 // 2. four paddles never clipped out of reach
 for(const [W,chat] of [[760,0],[1000,1],[1100,1]]){const p=await open(b,W,800);await fourPlayers(p);if(chat)await p.evaluate(()=>document.body.classList.add('chatdock'));await p.waitForTimeout(200);
  const r=await p.evaluate(()=>{const row=document.getElementById('paddles').getBoundingClientRect(),first=document.querySelector('.pad').getBoundingClientRect();return{row:row.left,first:first.left}});
  check(`first paddle reachable @${W}${chat?' with chat':''}`,r.first>=r.row-1,r);await p.close()}
 // 7. active paddle scrolled into view on a phone
 {const p=await open(b,390,800);await fourPlayers(p);await p.evaluate(()=>{S.turn=3;pub()});await p.waitForTimeout(300);
  const r=await p.evaluate(()=>{const row=document.getElementById('paddles').getBoundingClientRect(),on=document.querySelector('.pad.on').getBoundingClientRect();return{rowL:row.left,rowR:row.right,l:on.left,r:on.right}});
  check('active paddle scrolled into view @390',r.l>=r.rowL-1&&r.r<=r.rowR+1,r);await p.close()}
 // 3. calm mode shows lost hearts as lost
 {const p=await open(b,1000,800);await p.evaluate(()=>{SET.motion=false;save()});await p.click('#learn');await p.waitForTimeout(200);await prove(p);await p.waitForTimeout(300);
  const bad=await p.evaluate(()=>{const f=fitSet(S.rule);return list.find(c=>!f.has(c.id)).n});await p.fill('#q',bad);await p.click('#f button');await p.waitForTimeout(300);
  const full=await p.evaluate(()=>[...document.querySelectorAll('#php .hw')].filter(h=>{const fly=h.querySelector('.fly');const vis=fly&&getComputedStyle(fly).display!=='none'&&getComputedStyle(fly).opacity!=='0';return h.classList.contains('f')||vis}).length);
  check('calm mode: two hearts look full after one wrong answer',full===2,full);await p.close()}
 // 4. blitz end summary is not shown as an error and names the right colour
 {const p=await open(b,1000,800);await p.click('#blitz');await p.waitForTimeout(200);await p.evaluate(()=>{const id=setInterval(()=>{},1e9);});
  await p.evaluate(()=>{for(let i=0;i<61;i++)document.getElementById('bt')&&0});await p.evaluate(()=>{clearInterval(BT)});
  await p.evaluate(()=>{const f=document.getElementById('bf');const c=list.find(x=>!fitSet(dayLot()).has(x.id)).n;for(let i=0;i<3;i++){f.querySelector('input').value=c;f.requestSubmit()}});await p.waitForTimeout(300);
  const r=await p.evaluate(()=>{const s=document.querySelector('#bm span:last-child');return{text:document.getElementById('bm').textContent,color:s&&getComputedStyle(s).color}});
  check('blitz summary names the missed colour',/flash yellow on the map/.test(r.text)&&!/gold/.test(r.text),r.text);
  check('blitz summary is not in error red',r.color==='rgb(233, 198, 255)',r.color);await p.close()}
 // 9. autocorrect note is neutral, not error red
 {const p=await open(b,1000,800);await p.click('#learn');await p.waitForTimeout(200);await prove(p);await p.waitForTimeout(300);
  const good=await p.evaluate(()=>fitsOf(S.rule)[0].n);await p.fill('#q',good.toLowerCase().replace(/(.)(.)$/,'$2$1'));await p.click('#f button');await p.waitForTimeout(300);
  const c=await p.evaluate(()=>getComputedStyle($('msg')).color);check('autocorrect note uses neutral ink',c==='rgb(233, 198, 255)',[c,await p.textContent('#msg')]);await p.close()}
 // 8. input edges have enough contrast
 {const p=await open(b,1000,800);const c=await p.evaluate(()=>getComputedStyle($('jc')).borderTopColor);check('input border has 3:1 edge contrast',c==='rgb(185, 140, 255)',c);await p.close()}
 await b.close();done()})();
