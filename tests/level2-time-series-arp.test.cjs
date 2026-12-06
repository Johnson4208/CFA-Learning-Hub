const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const c={CFA_TEXTBOOK:{sources:{},chapters:{quantitative:{}}}};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync('level2-time-series.js','utf8'),c);const api=c.CFA_LEVEL2_TIMESERIES,d=api.data;
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,`${a} != ${b}`);
// Enumerate actual paths of a zero-mean independent +/-2 innovation process.
// Means and variances come from realized paths, not a copied forecast-variance formula.
const paths=[];for(const e1 of [-2,2])for(const e2 of [-2,2])for(const e3 of [-2,2]){const y1=2+.5*20+.2*18+e1,y2=2+.5*y1+.2*20+e2,y3=2+.5*y2+.2*y1+e3;paths.push([y1,y2,y3]);}
const means=[0,1,2].map(h=>paths.reduce((s,p)=>s+p[h],0)/paths.length),variances=means.map((m,h)=>paths.reduce((s,p)=>s+(p[h]-m)**2,0)/paths.length);
[15.6,13.8,12.02].forEach((v,i)=>near(means[i],v));[4,5,5.81].forEach((v,i)=>near(variances[i],v));near(means.reduce((a,b)=>a+b,0),41.42);
const totalVariance=paths.reduce((s,p)=>s+(p.reduce((a,b)=>a+b,0)-41.42)**2,0)/paths.length;assert.ok(totalVariance>variances.reduce((a,b)=>a+b,0),'Cross-horizon errors covary; summing variances is wrong for a total');
// Unit shock response by comparing paths, independent of the psi expression.
const trajectory=shock=>{const a=2+.5*20+.2*18+shock,b=2+.5*a+.2*20,z=2+.5*b+.2*a;return[a,b,z]};const noShock=trajectory(0),oneShock=trajectory(1);near(oneShock[2]-noShock[2],.45);
// Stability from companion eigenvalues, not from the text's triangle inequalities.
const roots=(a,b)=>[(a+Math.sqrt(a*a+4*b))/2,(a-Math.sqrt(a*a+4*b))/2];assert.ok(roots(.5,.2).every(x=>Math.abs(x)<1));assert.ok(roots(.8,.4).some(x=>Math.abs(x)>1));near(roots(.8,.2)[0],1);
let history=[18,20];for(let n=0;n<160;n++)history.push(2+.5*history.at(-1)+.2*history.at(-2));near(history.at(-1),2/.3);
const updated=2+.5*16+.2*20;near(updated,14);near(updated-means[1],.2);
// Rebuild errors from displayed actual/forecast records and verify date information sets.
const rows=d.forecastLog.rows,month=s=>{const a=s.split('/').map(Number);return a.length===3?a[2]*12+a[1]-1:a[1]*12+a[0]-1};
const errors=rows.map(r=>{assert.equal(month(r[1])-month(r[0]),1);return[Number(r[2])-Number(r[3]),Number(r[2])-Number(r[4])]}),rmse=i=>Math.sqrt(errors.reduce((s,e)=>s+e[i]**2,0)/errors.length);
near(rmse(0),Math.sqrt(4.74));near(rmse(1),Math.sqrt(5.16));assert.ok(rmse(0)<rmse(1));assert.equal(errors.filter(e=>Math.abs(e[1])<Math.abs(e[0])).length,3);near(errors.at(-1)[1],4.2);
const latest=d.snapshots.rows.filter(r=>r[0]==='30/09/2026');assert.equal(latest.length,2);latest.forEach((r,i)=>near(Number(r[2])+Number(r[3])*20+Number(r[4])*18,Number(rows.at(-1)[3+i])));
const expected={27:means[0],28:means[1],29:means[2],30:history.at(-1),31:.8+.4,32:oneShock[2]-noShock[2],33:variances[2],34:updated,35:rmse(0),36:rmse(1)};
for(const [n,v]of Object.entries(expected)){const q=d.questions.find(q=>q.id==='l2ts-q'+n);assert.equal(q.type,'numerical');for(const side of [0,1])near(Number(q.options[q.correct].split('|')[side].replace(',','.')),v,1e-8);}
// Chapter-scoped supplement mounts exactly three escaped, semantic, bilingual tables.
assert.equal(c.CFA_TEXTBOOK.chapters.quantitative[d.id].renderSection,api.renderSection);
for(const lang of ['vi','en']){c.CFA_STUDY_CONTEXT={lang};for(const id of ['l2ts-s17','l2ts-s19','l2ts-s20']){const h=api.renderSection(id);assert.equal((h.match(/<table /g)||[]).length,1);assert.ok(h.includes('scope="col"')&&h.includes('scope="row"'));assert.ok(!h.includes('undefined'));assert.ok(h.includes(lang==='en'?'Original exercise-supplied':'Dữ liệu và output'));}assert.equal(api.renderSection('l2ts-s1'),'');assert.equal(api.renderSection('l2mr-s17'),'');}
const saved=d.calendar.rows[0][0];d.calendar.rows[0][0]='<img onerror=alert(1)>';const html=api.renderSection('l2ts-s17');assert.ok(html.includes('&lt;img'));assert.ok(!html.includes('<img'));d.calendar.rows[0][0]=saved;
const ledger=JSON.parse(fs.readFileSync('curriculum/level2-time-series-development.json'));for(const [key,value]of [['AR2One',means[0]],['AR2Two',means[1]],['AR2Three',means[2]],['AR2ErrorVariance3',variances[2]],['windowRMSEA',rmse(0)],['windowRMSEB',rmse(1)]])near(ledger.numericAnchors[key],value);
assert.equal(ledger.inventory.verified2027OfficialOutcomes,0);assert.equal(d.scopeStatus,'2027-official-outcome-mapping-pending');assert.ok(d.sections.find(s=>s.id==='l2ts-s19').text.includes('No covariance estimates or joint stability-test output'));assert.ok(d.sections.find(s=>s.id==='l2ts-s20').text.includes('Earlier coefficients are not provided'));
console.log('PASS enumerated AR(2) paths,means/variances/covariance,unit-shock propagation,companion stability/mean convergence,updated forecast,dated policy log and ten bilingual numeric answers;three scoped semantic tables and unchanged source gate.');
