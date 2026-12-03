(() => {
const get=id=>document.getElementById(id);
const button=get('helper-submit'), result=get('helper-result');
const old=button.cloneNode(true);button.replaceWith(old);
old.addEventListener('click',async()=>{
const d=Object.fromEntries(['space','sun','location','season','humidity','experience','depth'].map(k=>[k,get(k).value]));
result.classList.add('visible');
const cool=[['Black Seeded Simpson lettuce','Sow shallowly in moist mix; harvest outer leaves.','some',0],['French Breakfast radish','Direct sow in loose soil; thin to packet spacing.','many',6],['Paris Market carrot','Direct sow in loose soil; thin seedlings.','many',9],['Red Russian kale','Sow in cool weather; harvest young leaves.','some',9]];
const warm=[['Red Malabar spinach','Sow after frost in warm soil; provide a trellis.','some',9],['Tom Thumb pea','A compact cool-season pea; save for a cooler planting window.','many',9],['Dwarf Greek basil','Sow after frost; pinch tips for bushier growth.','many',6],['Little Marvel pea','Plant in cool weather rather than summer heat.','many',9]];
const depth=d.depth==='6–8 inches'?6:d.depth==='9–12 inches'?9:d.depth==='Over 12 inches'?13:0;
const adequate=['some','many'].includes(d.sun);
const pool=d.season==='warm'?warm.filter(x=>!x[0].includes('pea')):d.season==='cool'?cool:[];
const picks=adequate?pool.filter(x=>(x[2]==='some'||d.sun==='many')&&depth>=x[3]):[];
let lines=[];
if(picks.length){lines.push('YOUR SEED MATCHES',...picks.map(x=>x[0]+' — '+x[1]),'YOUR PROPOSED COMPLETE KIT', (picks.length>2?'GrowBox Two-Section Bundle ($59.99 proposed base kit)':'GrowBox Starter ($44.99 proposed base kit)')+' + '+picks.map(x=>x[0]).join(', ')+' + planting guide. Seed-inclusive price not set. Plant spacing may require separate sections.');}
else {lines.push('SEEDS TO CONSIDER',...(d.season==='warm'?['Dwarf Greek basil','Red Malabar spinach']:['Black Seeded Simpson lettuce','French Breakfast radish']).map(x=>x+' — conditional on suitable season, light and container depth.'),'Confirm sunlight, usable soil depth and local planting dates before selecting a complete kit.');}
if(d.space==='indoors')lines.push('Indoor growing requires adequate light and an indoor-rated container; GrowBox is an outdoor concept.');
if(d.space==='balcony')lines.push('Check balcony load limits and drainage.');
if(d.humidity==='Humid')lines.push('Allow airflow and avoid prolonged wet foliage.');
if(d.humidity==='Dry')lines.push('Check container moisture frequently.');
if(d.experience==='Beginner')lines.push('Start with one or two varieties and follow packet spacing.');
lines.push('WHY IT MATTERS','Growing different crop varieties can help maintain interest in agricultural genetic diversity. Our seed-inclusive kits are proposed, not available for sale.');
const fallback='Personalized seed planner • rule-based, not AI. No live local weather lookup.\n\n'+lines.join('\n\n');
result.textContent=fallback;
const link=document.createElement('a');link.href='#seeds';link.className='text-link';link.textContent='Explore seed collection';link.style.display='block';link.addEventListener('click',()=>get('helper-close').click());result.append(link);
try{const response=await fetch('/.netlify/functions/garden-ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d),signal:AbortSignal.timeout(12000)});if(!response.ok)return;const body=await response.json();if(typeof body.answer==='string'&&body.answer.trim()){result.textContent=fallback+'\n\nAI growing guidance — verify locally:\n'+body.answer;result.append(link);}}catch{}
});
})();