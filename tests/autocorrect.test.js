// autocorrect keeps working with accented letters next to short words like "s" or "e"
const {chromium,open,check,done}=require('./lib');
(async()=>{const b=await chromium.launch();const p=await open(b,800,600);
 const cases=[["são tomé and princiep","São Tomé and Principe"],["Sāo Tome","São Tomé and Principe"],["côte d'ivoier","Côte d’Ivoire"],["s korea","South Korea"],["phillipines","Philippines"],["kazakstan","Kazakhstan"]];
 for(const[q,want] of cases){const got=await p.evaluate(q=>(fix(q)||{}).n||null,q);check(`"${q}" → ${want}`,got===want,got)}
 await b.close();done()})();
