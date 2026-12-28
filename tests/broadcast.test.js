// Neon arcade look: clock in the top strip, tower shows bids, lot caption + control bar stacked
const {chromium,open,check,done}=require('./lib');
(async()=>{const b=await chromium.launch();
 for(const W of [1280,390]){const p=await open(b,W,800);await p.click('#learn');await p.waitForTimeout(400);
  await p.evaluate(()=>{clearT();S.turn=0;S.bid=4;S.holder=1;pub()});await p.waitForTimeout(300);
  const clk=await p.evaluate(()=>{const c=$('tclock');return c&&!c.hidden&&/^\d{1,2}$/.test($('tsecs').textContent)&&!!c.closest('.top')});
  check(`clock sits in the top strip @${W}`,clk);
  const pb=await p.evaluate(()=>[...document.querySelectorAll('#paddles .pb')].map(e=>e.textContent));
  check(`tower shows each player's bid @${W}`,pb.length===2&&pb[1]==='4',pb);
  const st=await p.evaluate(()=>{const l=document.querySelector('#lotbox .lot').getBoundingClientRect(),m=$('stage').getBoundingClientRect(),d=$('ctl').getBoundingClientRect();return l.top<m.top&&m.bottom<=d.top+1});
  check(`lot banner above the map, controls below @${W}`,st);
  const logo=await p.evaluate(()=>{const s=document.querySelector('.logo span');return s.scrollWidth<=s.clientWidth+1});
  check(`logo not cut off @${W}`,logo);
  await p.close()}
 await b.close();done()})();
