// online room: join, rename filter, settings, chat filter, mute, kick, start
const {chromium,open,check,done}=require('./lib');
(async()=>{const b=await chromium.launch();
 for(const W of [1280,390]){const ctx=await b.newContext({viewport:{width:W,height:820}});const t=`@${W}`;
  const h=await open(b,W,820,{ctx,mock:1}),g=await open(b,W,820,{ctx,mock:1});
  await h.click('#host');await h.waitForTimeout(500);const code=await h.evaluate(()=>S.code);
  await g.fill('#jc',code);await g.click('#jb');await g.waitForTimeout(2200);
  check(`guest joins ${t}`,(await h.evaluate(()=>S.players.length))===2);
  await g.fill('#lnick','sh1thead');await g.click('#nickf button');await g.waitForTimeout(200);check(`rude name refused ${t}`,/isn't allowed/.test(await g.textContent('#nickm')));
  await g.fill('#lnick','Captain Atlas');await g.click('#nickf button');await g.waitForTimeout(700);check(`rename reaches host ${t}`,(await h.evaluate(()=>S.players[1].name))==='Captain Atlas');
  await h.click('[data-cfg=target][data-v="3"]');await h.waitForTimeout(600);check(`room setting reaches guest ${t}`,(await g.evaluate(()=>S.cfg.target))===3);
  if(await g.evaluate(()=>$('chatp').hidden))await g.click('#chatb');
  await g.fill('#chati','hello room');await g.press('#chati','Enter');await g.waitForTimeout(400);
  check(`chat reaches host ${t}`,await h.evaluate(()=>CHAT.some(m=>m.text==='hello room')));
  await g.waitForTimeout(1300);await g.fill('#chati','f8ck this');await g.press('#chati','Enter');await g.waitForTimeout(200);check(`rude chat blocked ${t}`,/Not sent/.test(await g.textContent('#chatn')));
  await h.screenshot({path:`/tmp/ga_lobby_host_${W}.png`});await g.screenshot({path:`/tmp/ga_lobby_guest_${W}.png`});
  if(await h.evaluate(()=>$('chatp').hidden))await h.click('#chatb');await h.evaluate(()=>{$('chatpp').open=true});await h.click('[data-mute]');await h.waitForTimeout(500);check(`mute reaches guest ${t}`,await g.evaluate(()=>S.muted.length===1));
  if(!(await h.evaluate(()=>$('chatp').hidden))&&W<1000)await h.click('#chatx');await h.click('#start');await h.waitForTimeout(900);check(`game starts for guest ${t}`,(await g.evaluate(()=>S.phase))==='bid');
  await g.screenshot({path:`/tmp/ga_room_game_${W}.png`});
  check(`no sideways scroll ${t}`,await g.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  check(`no errors ${t}`,h.errs.length+g.errs.length===0,[...h.errs,...g.errs]);await ctx.close()}
 await b.close();done()})();
