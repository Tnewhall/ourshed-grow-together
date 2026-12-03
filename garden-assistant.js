(() => {
const get=id=>document.getElementById(id);
const button=get('helper-submit'), result=get('helper-result');
const old=button.cloneNode(true);button.replaceWith(old);
old.addEventListener('click',async()=>{
const data=Object.fromEntries(['space','sun','location','season','humidity','experience','depth'].map(k=>[k,get(k).value]));
result.classList.add('visible');
const options=[];
if(data.space==='indoors'||['little','unknown'].includes(data.sun)) options.push('Confirm adequate light and an appropriate container before selecting seeds.');
else if(data.season==='cool'){
options.push('Black Seeded Simpson lettuce — sow shallowly in moist potting mix; harvest outer leaves.');
if(data.sun==='many'&&data.depth!=='Unknown') options.push('French Breakfast radish — direct sow in loose soil; thin according to packet instructions.');
if(data.sun==='many'&&['9–12 inches','Over 12 inches'].includes(data.depth)) options.push('Paris Market carrot — direct sow in loose, deep enough soil; thin seedlings.');
}else options.push('Check your local planting calendar before choosing a cool-season seed from our proposed collection.');
if(data.humidity==='Humid')options.push('Allow airflow and avoid prolonged wet foliage.');
if(data.humidity==='Dry')options.push('Check container moisture frequently.');
if(data.space==='balcony')options.push('Confirm balcony load limits and drainage rules.');
const fallback='Rule-based demo (not AI). Location is not automatically checked against weather data.\n\n'+options.join('\n\n')+'\n\nConfirm local frost dates, seed packet guidance and usable soil depth. GrowBox compatibility is not yet validated.';
result.textContent='Checking assistant availability…';old.disabled=true;
try{
const response=await fetch('/.netlify/functions/garden-ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(12000)});
if(!response.ok)throw Error('Unavailable');
const body=await response.json();if(typeof body.answer!=='string'||!body.answer.trim())throw Error('Invalid response');
result.textContent='AI guidance — verify locally.\n\n'+body.answer;
}catch{result.textContent=fallback;}finally{old.disabled=false;}
const link=document.createElement('a');link.href='#seeds';link.className='text-link';link.textContent='Explore proposed seeds';link.style.display='block';link.addEventListener('click',()=>get('helper-close').click());result.append(link);
});
})();