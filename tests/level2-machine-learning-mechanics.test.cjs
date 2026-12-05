const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const c={console};c.window=c;vm.createContext(c);
for(const p of ['course-textbook.js','level2-machine-learning.js'])vm.runInContext(fs.readFileSync(p,'utf8'),c);
const d=c.CFA_LEVEL2_ML.data,near=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<tol,`${a} != ${b}`);
// Independently minimize the explicitly normalized scalar objectives on a grid.
function minimum(fn){let value=Infinity,beta;for(let n=-2000;n<=2000;n++){const b=n/1000,v=fn(b);if(v<value){value=v;beta=b;}}return beta;}
const ridge1=minimum(b=>(1-b)**2+b*b),ridge3=minimum(b=>(1-b)**2+3*b*b);
const lasso1=minimum(b=>(1-b)**2+Math.abs(b)),lasso3=minimum(b=>(1-b)**2+3*Math.abs(b));
near(ridge1,.5);near(ridge3,.25);near(lasso1,.5);near(lasso3,0);
const Q=[0,0],A=[1,100],B=[3,0],distance=(x,y,scale=[1,1])=>Math.hypot(...x.map((v,i)=>(v-y[i])/scale[i]));
const rawA=distance(Q,A),scaledA=distance(Q,A,[1,100]);assert.ok(rawA>distance(Q,B));assert.ok(scaledA<distance(Q,B,[1,100]));
// Gini as probability of disagreeing labels in two independent draws with replacement.
const impurity=ys=>ys.reduce((a,y)=>a+ys.filter(z=>z!==y).length,0)/ys.length**2;
const parent=[1,1,1,1,0,0,0,0,0,0],leftA=[1,1,1,1,0],rightA=[0,0,0,0,0],leftB=[1,1],rightB=[1,1,0,0,0,0,0,0];
const weighted=(L,R)=>(L.length*impurity(L)+R.length*impurity(R))/(L.length+R.length),g=impurity(parent),wa=weighted(leftA,rightA),wb=weighted(leftB,rightB);
near(g,.48);near(wa,.16);near(wb,.3);assert.ok(g-wa>g-wb);assert.ok(leftA.length>=3&&rightA.length>=3);assert.ok(leftB.length<3);
// Enumerate a common Rademacher shock plus independent shocks, not the lesson's variance expression.
const sampleMeans=[];for(let mask=0;mask<16;mask++){const common=(mask&1?1:-1)*1.5;const predictions=Array.from({length:3},(_,i)=>common+(mask&(1<<(i+1))?1:-1)*Math.sqrt(6.75));sampleMeans.push(predictions.reduce((a,b)=>a+b,0)/3);}
const mean=xs=>xs.reduce((a,b)=>a+b,0)/xs.length,variance=xs=>mean(xs.map(x=>(x-mean(xs))**2));near(mean(sampleMeans),0);near(variance(sampleMeans),4.5);
// Sum every entry in the ten-prediction covariance matrix before averaging.
let variance10=0;for(let i=0;i<10;i++)for(let j=0;j<10;j++)variance10+=i===j?9:2.25;variance10/=100;near(variance10,2.925);
const targets=[2,4];let predictions=targets.map(()=>mean(targets));const mse=()=>mean(targets.map((y,i)=>(y-predictions[i])**2));near(mse(),1);
const steps=[];for(let m=0;m<2;m++){const residuals=targets.map((y,i)=>y-predictions[i]);predictions=predictions.map((p,i)=>p+.2*residuals[i]);steps.push({predictions:predictions.slice(),mse:mse()});}
near(steps[0].mse,.64);near(steps[1].predictions[0],2.64);near(steps[1].predictions[1],3.36);near(steps[1].mse,.4096);
const hinge=(label,score)=>Math.max(0,1-label*score);near(hinge(-1,.4),1.4);near(hinge(1,.4),.6);near(hinge(1,1),0);near(hinge(1,2),0);
// Derive the stated covariance from centered raw observations and demonstrate discarded target information.
const features=[[3,1],[3,-1],[-3,1],[-3,-1]],cols=[0,1].map(j=>features.map(x=>x[j]));const cov=mean(features.map(x=>x[0]*x[1]));near(cov,0);near(variance(cols[0]),9);near(variance(cols[1]),1);const retained=variance(cols[0])/(variance(cols[0])+variance(cols[1]));near(retained,.9);
near(mean(cols[1]),0);near(mean(cols[1].map(y=>y*y)),1); // PC1-only constant forecast loses the second-coordinate target in this symmetric fixture.
const points=[0,2,8,10];let centers=[0,8];const assign=cs=>points.map(x=>Math.abs(x-cs[0])<Math.abs(x-cs[1])?0:1),sse=(cs,as)=>points.reduce((a,x,i)=>a+(x-cs[as[i]])**2,0);
const assignments=assign(centers);near(sse(centers,assignments),8);centers=centers.map((_,j)=>mean(points.filter((_,i)=>assignments[i]===j)));assert.deepEqual(centers,[1,9]);assert.deepEqual(assign(centers),assignments);const finalSSE=sse(centers,assignments);near(finalSSE,4);
const numerical=new Map([[15,ridge1],[16,lasso1],[17,lasso3],[18,rawA],[19,scaledA],[20,g],[21,wa],[22,g-wa],[23,variance10],[24,steps[0].mse],[25,steps[1].predictions[0]],[26,hinge(-1,.4)],[31,retained],[32,finalSSE]]);
for(const [n,value]of numerical){const q=d.questions.find(q=>q.id===`l2ml-q${n}`);assert.ok(q);assert.equal(q.type,'numerical');for(const side of q.options[q.correct].split('|'))near(Number(side),value,1e-8);}
assert.equal(numerical.size,14);assert.equal(d.questions.filter(q=>Number(q.id.slice(-2))>14&&Number(q.id.slice(-2))<=34).length,20);assert.equal(d.questions.filter(q=>q.type==='numerical').length,38);
for(let i=1;i<=34;i++)assert.ok(d.questions.some(q=>q.id===`l2ml-q${String(i).padStart(2,'0')}`));
for(const f of d.formulas.slice(9,19)){const h=c.CFA_TEXTBOOK.formatEquation(f.eq);assert.ok(h.startsWith('<math'));assert.ok(!/frac\(|sqrt\(|\^\{|_[A-Za-z]/.test(h));}
assert.ok(c.CFA_TEXTBOOK.formatEquation(d.formulas.find(f=>f.id==='l2ml-distance').eq).includes('<msqrt>'));
const ledger=JSON.parse(fs.readFileSync('curriculum/level2-machine-learning-development.json','utf8'));for(const [k,list]of [['explanatorySections',d.sections],['formulas',d.formulas],['cases',d.cases],['questions',d.questions]])assert.equal(ledger.inventory[k],list.length);assert.equal(ledger.batch,109);assert.equal(ledger.inventory.verified2027OfficialOutcomes,0);
for(const key of ['ridgeLambda1','ridgeLambda3','lassoLambda1','lassoLambda3','rawNeighborDistance','scaledNeighborDistance','parentGini','splitAWeightedGini','splitAGain','splitBWeightedGini','ensembleVariance10','ensembleVarianceLimit','boostFirstMSE','boostSecondFirstPrediction','boostSecondMSE','hingeLoss','pcaFirstRatio','kmeansSSE'])assert.equal(typeof ledger.numericAnchors[key],'number');
const lesson=c.CFA_TEXTBOOK.chapters.quantitative[d.id];assert.equal(lesson.workedExamples.length,13);assert.equal(lesson.practice.length,54);assert.equal(lesson.formulaRows.length,30);
console.log('PASS fourteen added bilingual numerical answers, independent objective minimization, geometric neighbor reversal, draw-based Gini, explicit covariance/enumerated shocks, recursive boosting, hinge boundary, raw-covariance PCA, iterative clustering and ten MathML formulas.');
