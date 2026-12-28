// behaviour must survive the makeover: solo match, hearts, autocorrect, blitz, eggs, leave dialog
const {chromium,open,check,done,prove}=require('./lib');
(async()=>{const b=await chromium.launch();
 for(const W of [1280,390]){const p=await open(b,W,W>500?820:820);const t=`@${W}`;
  await p.click('#learn');await p.waitForTimeout(300);
  check(`bid buttons show ${t}`,(await p.$$('[data-bid]')).length>0);
  await p.click('[data-bid]');await p.waitForTimeout(2600);await p.screenshot({path:`/tmp/ga_bid2_${W}.png`});
  await prove(p);await p.waitForTimeout(1900);
  const good=await p.evaluate(()=>fitsOf(S.rule)[0].n),bad=await p.evaluate(()=>{const f=fitSet(S.rule);return list.find(c=>!f.has(c.id)).n});
  await p.fill('#q',good.toLowerCase().replace(/(.)(.)$/,'$2$1'));await p.click('#f button');await p.waitForTimeout(300);
  check(`typo autocorrected, no heart lost ${t}`,(await p.evaluate(()=>[S.named.length,S.hp]))+''==='1,3',await p.evaluate(()=>[S.named.length,S.hp,$('msg').textContent]));
  await p.fill('#q',bad);await p.click('#f button');await p.waitForTimeout(300);
  check(`wrong country costs a heart ${t}`,(await p.evaluate(()=>S.hp))===2);
  await p.screenshot({path:`/tmp/ga_prove2_${W}.png`});
  await p.click('[data-act=fold]');await p.waitForTimeout(2300);
  check(`result shows sold stamp ${t}`,await p.evaluate(()=>!$('stamp').hidden&&/Sold/.test($('stamp').textContent)));
  await p.screenshot({path:`/tmp/ga_result2_${W}.png`});
  // play to the end
  for(let i=0;i<12&&!(await p.evaluate(()=>S.phase==='over'));i++){await p.click('[data-act=next]');await p.waitForTimeout(150);await prove(p);await p.waitForTimeout(150);await p.click('[data-act=fold]');await p.waitForTimeout(300)}
  check(`match reaches the end ${t}`,await p.evaluate(()=>S.phase==='over'));await p.waitForTimeout(1500);await p.screenshot({path:`/tmp/ga_over_${W}.png`});
  await p.click('.logo');await p.waitForTimeout(300);check(`logo returns home after a finished match ${t}`,await p.evaluate(()=>view==='home'));
  // blitz
  await p.click('#blitz');await p.waitForTimeout(300);
  const bf=await p.evaluate(()=>fitsOf(dayLot()).slice(0,2).map(c=>c.n));for(const n of bf){await p.fill('#bq2',n);await p.keyboard.press('Enter');await p.waitForTimeout(250)}
  check(`blitz counts answers ${t}`,/2 named/.test(await p.textContent('#bc')));await p.screenshot({path:`/tmp/ga_blitz_${W}.png`});
  await p.click('#bq');await p.waitForTimeout(200);check(`leave dialog appears ${t}`,!!(await p.$('#ov')));await p.screenshot({path:`/tmp/ga_leave_${W}.png`});
  await p.click('#goo');await p.waitForTimeout(200);
  // easter egg toast
  await p.evaluate(()=>egg("earth","Bidding on the whole planet? Admirably bold."));await p.waitForTimeout(500);await p.screenshot({path:`/tmp/ga_egg_${W}.png`});
  check(`no errors ${t}`,p.errs.length===0,p.errs);await p.close()}
 await b.close();done()})();
