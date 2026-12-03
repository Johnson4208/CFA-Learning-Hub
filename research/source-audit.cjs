/* One-off public source reachability audit. HTTP reachability is NOT academic validation. */
'use strict';
const fs=require('node:fs');
const D=JSON.parse(fs.readFileSync('research/data.js','utf8').trim().replace(/^window\.CFA_RESEARCH_DATA=/,'').replace(/;$/,''));
const urls=[...new Set(D.topics.flatMap(t=>[t.url,...t.references.map(r=>r.url)]).concat(D.prizes.map(p=>p.url)))].sort();
const groups=new Map();
for(const url of urls){const host=new URL(url).hostname;if(!groups.has(host))groups.set(host,[]);groups.get(host).push(url)}
const queue=[...groups.values()],results=[];
async function request(url,method){
 const response=await fetch(url,{method,redirect:'follow',signal:AbortSignal.timeout(9000),headers:{'User-Agent':'CFA-Learning-Hub-source-audit/1.0 (educational link validation)','Accept':'text/html,application/pdf,*/*;q=0.1',...(method==='GET'?{'Range':'bytes=0-1023'}:{})}});
 const out={status:response.status,finalURL:response.url};
 if(response.body)await response.body.cancel().catch(()=>{});
 return out;
}
async function audit(url){
 try{
  let r=await request(url,'HEAD');
  if(r.status>=400&&![429,503].includes(r.status))r=await request(url,'GET');
  const state=r.status>=200&&r.status<300?'reachable':r.status===404||r.status===410?'possible_missing':r.status===401||r.status===403||r.status===429?'restricted_or_rate_limited':'other_http';
  return {url,...r,state};
 }catch(e){return {url,state:'network_or_timeout',error:String(e.cause?.code||e.name||e.message)}}
}
async function main(){
 const worker=async()=>{for(;;){const group=queue.shift();if(!group)return;for(const url of group){results.push(await audit(url));await new Promise(r=>setTimeout(r,100));}}};
 await Promise.all(Array.from({length:8},worker));
 results.sort((a,b)=>a.url.localeCompare(b.url));
 // Publisher restrictions are reported separately from broken destinations.
 const counts=Object.fromEntries([...new Set(results.map(r=>r.state))].sort().map(s=>[s,results.filter(r=>r.state===s).length]));
 fs.writeFileSync('research-source-audit.json',JSON.stringify({checkedAt:new Date().toISOString(),total:results.length,counts,results},null,2));
 console.log(JSON.stringify({total:results.length,counts,possibleMissing:results.filter(r=>r.state==='possible_missing')},null,2));
}
main().catch(e=>{console.error(e);process.exitCode=1});
