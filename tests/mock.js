(()=>{const id=Math.random().toString(36).slice(2);
window.claude={use:async n=>{
 if(n==='user')return{me:async()=>({id:'u'+id,name:'Tester '+id.slice(0,2),avatarUrl:'',color:'#f00'}),profiles:async()=>({})};
 if(n==='room')return{join:async name=>{const bc=new BroadcastChannel('r-'+name);const h={};let pc=null;
  bc.onmessage=e=>{const m=e.data;if(m.from===id)return;
   if(m.t==='join'){pc&&pc({joined:[{peer:m.from}],left:[]});bc.postMessage({t:'hi',from:id})}
   else if(m.t==='hi'){pc&&pc({joined:[{peer:m.from}],left:[]})}
   else if(m.t==='left'){pc&&pc({joined:[],left:[{peer:m.from}]})}
   else if(m.t==='ev'){(h[m.topic]||[]).forEach(f=>f({peer:m.from,by:'u'+m.from,isMe:false,sameTab:false,data:m.data}))}};
  bc.postMessage({t:'join',from:id});
  return{emit:async(topic,data)=>{bc.postMessage({t:'ev',from:id,topic,data});(h[topic]||[]).forEach(f=>f({peer:id,isMe:true,sameTab:true,data}))},
   on:(t,f)=>{(h[t]=h[t]||[]).push(f)},onPeers:f=>{pc=f},presence(){},leave(){bc.postMessage({t:'left',from:id})}}}};
 return null}}})();
