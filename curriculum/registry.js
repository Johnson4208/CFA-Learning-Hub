/* Additive exam-year modules. Existing lesson IDs and browser storage are retained. */
(function(){
  'use strict';
  const modules=[];
  const outline='https://www.cfainstitute.org/sites/default/files/2027levelitopicoutline_online.pdf';
  const errata='https://www.cfainstitute.org/sites/default/files/docs/programs/cfa-program/candidate-resources/2027-cfa-program-level-1-notice.pdf';
  const S=(los,id,title,text)=>({los,id,title,text});
  const merge=(a,b)=>[0,1].map(i=>a.split('|')[i]+' '+b.split('|')[i]).join('|');
  const C=(id,title,preview,text,example,trap,aliases,related=[])=>({id,title,preview,text:merge(text,trap),example,aliases,related});
  const F=(id,name,eq,vars,example,trap)=>({id,name,eq,vars,example,trap});
  const Q=(los,id,question,options,correct,explanation,type='application')=>({los,id,question,options,correct,explanation,type});
  // Explicit editorial links: a qualitative outcome can legitimately have no formula.
  const economicsLinks={
    'fiscal-policy':[
      [['fp-fiscal-policy'],[]],
      [['fp-primary-balance','fp-debt-ratio','fp-crowding-out','fp-ricardian'],['fp-overall-balance','fp-primary','fp-debt-dynamics']],
      [['fp-transfer','fp-multiplier'],['fp-spending-multiplier','fp-tax-multiplier','fp-open-multiplier']],
      [['fp-automatic-stabilizer','fp-structural-balance','fp-policy-lag','fp-crowding-out'],['fp-overall-balance','fp-primary']]
    ],
    'monetary-policy':[
      [['mp-mandate','mp-lolr','mp-reserves'],[]],
      [['mp-reserves','mp-ample-reserves','mp-transmission','mp-neutral-rate','mp-policy-surprise'],['mp-real-rate','mp-borrowing-rate','mp-interest-sensitivity','mp-money-multiplier']],
      [['mp-credibility','mp-qe','mp-trilemma','mp-neutral-rate'],['mp-real-rate']],
      [['mp-transmission','mp-policy-surprise'],['mp-interest-sensitivity']]
    ],
    'geopolitics':[
      [['gp-state-actor','gp-non-state'],[]],
      [['gp-globalization','gp-fragmentation'],[]],
      [['gp-imf','gp-world-bank','gp-wto'],[]],
      [['gp-event-risk','gp-signpost','gp-velocity'],[]],
      [['gp-fragmentation','gp-velocity'],['gp-disruption-cost']],
      [['gp-signpost','gp-velocity','gp-event-risk'],['gp-scenario-value','gp-disruption-cost']]
    ],
    'international-trade':[
      [['tr-comparative','tr-opportunity-cost'],['tr-opportunity-ratio']],
      [['tr-tariff','tr-quota','tr-quota-rent','tr-deadweight'],['tr-imports','tr-tariff-revenue','tr-tariff-dwl','tr-subsidy-cost']],
      [['tr-fta','tr-customs-union','tr-diversion'],[]]
    ],
    'capital-flows-fx':[
      [['cf-domestic-quote','cf-reciprocal','cf-real-rate'],['cf-foreign-change','cf-domestic-change','cf-real-index']],
      [['cf-currency-board','cf-peg','cf-mismatch','cf-sudden-stop'],['cf-domestic-return']],
      [['cf-controls','cf-sudden-stop'],[]]
    ],
    'exchange-rate-calculations':[
      [['xc-cross','xc-bid-ask'],['xc-cross-rate']],
      [['xc-cip','xc-forward-points','xc-forward-premium','xc-basis','xc-hedge-notional'],['xc-forward-simple','xc-forward-effective','xc-points-rate','xc-period-premium','xc-annual-premium','xc-hedged-cost']]
    ]
  };
  function register(m){
    if(modules.some(x=>x.id===m.id))throw Error('Duplicate module '+m.id);
    // Stable per-question permutation: preserve VI/EN alignment without answer-position cycles.
    m.questions=m.questions.map(q=>{
      const order=q.options.map((_,i)=>i);let seed=2166136261;
      for(const ch of q.id)seed=Math.imul(seed^ch.charCodeAt(0),16777619)>>>0;
      for(let i=order.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[order[i],order[j]]=[order[j],order[i]];}
      return {...q,options:order.map(i=>q.options[i]),correct:order.indexOf(q.correct)};
    });
    const refs=[['CFA Institute · 2027 outline',outline],['CFA Institute · 2027 errata',errata],...m.refs];
    m.year=2027;m.level='I';m.course=m.course||'economics';m.source=outline;m.errataSource=errata;
    // Original paraphrases are linked by module and alphabetical LOS location, not invented official IDs.
    m.outcomes=m.outcomes.map((summary,i)=>{
      const los=i+1,ss=m.sections.filter(x=>x.los.includes(los)),qs=m.questions.filter(x=>x.los===los),links=(m.losLinks||economicsLinks[m.id])?.[i];
      if(!links)throw Error('Missing explicit concept/formula LOS links: '+m.id+'/'+los);
      return {internalId:'internal-2027-I-'+m.id+'-'+String.fromCharCode(97+i),letter:String.fromCharCode(97+i),summary,source:outline,pdfPage:m.pdfPage,sections:ss.map(x=>x.id),concepts:links[0],formulas:links[1],examples:m.examples.filter(x=>x.los.includes(los)).map(x=>x.id),questions:qs.map(x=>x.id),status:{content:'developed',numerical:'see-regression-evidence; not-independently-validated',academic:'not-independently-reviewed',browser:'see-module-checkpoint',coverage:'internally-mapped'}};
    });
    modules.push(m);
    const book=window.CFA_TEXTBOOK;
    const refKeys=refs.map((ref,i)=>{const key='module-'+m.id+'-'+i;book.sources[key]=ref;return key});
    const first=m.examples[0];
    book.chapters[m.course][m.id]={title:m.title,sections:m.sections,table:m.table,models:m.models,worked:{facts:first.facts,answer:first.answer},workedExamples:m.examples.slice(1),question:m.recall,answer:m.recallAnswer,practice:m.questions,formulaRows:m.formulas,refs:refKeys,module:m.id};
    if(m.formulas.length)book.formulas[m.course+'/'+m.id]=[m.formulas[0].eq,m.formulas[0].vars];
    for(const c of m.concepts)window.CFA_CONCEPT_DEPTH.push({...c,course:m.course,lesson:m.id,crossLink:true,refs});
    (window.CFA_ADDITIONAL_UNITS??=[]).push({course:m.course,unit:{id:m.id,title:m.title,lead:m.lead,points:m.outcomes.map(x=>x.summary),caseTitle:first.title,caseFacts:first.facts,caseQuestion:m.recall,solution:first.answer,source:m.refs[0][1],moduleYear:2027}});
  }
  function attachFormulas(){
    const data=window.CFA_FORMULA_DATA;if(!data)return;
    const ids=new Set(data.rows.map(x=>x.id));
    for(const m of modules)for(const f of m.formulas){if(ids.has(f.id))continue;data.rows.push({...f,c:m.course,u:m.id});ids.add(f.id);}
  }
  function renderCoverage(language,unitMap){
    const tr=s=>String(s).split('|')[language==='en'?1:0]??String(s).split('|')[0];
    const e=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
    return '<details class="audit-expand"><summary>'+e(tr('Ma trận LOS · các module mới 2027|LOS traceability · new 2027 modules'))+'</summary><p>'+e(tr('Mục tiêu được diễn giải lại; a, b… là vị trí trong module, ID internal là nội bộ. Đã phát triển và ánh xạ nội dung; chưa kiểm định học thuật độc lập.|Outcomes are paraphrased; a, b… indicate positions within modules and internal IDs are local. Content is developed and internally mapped, without independent academic validation.'))+'</p>'+modules.map(m=>'<section class="audit-topic"><h4>'+e(tr(m.title))+' · '+m.outcomes.length+' LOS</h4>'+m.outcomes.map(o=>'<article class="module-los-row"><strong>'+e(m.moduleTitle+' · '+o.letter)+'. '+e(tr(o.summary))+'</strong><p>'+o.sections.length+' '+e(tr('tiểu mục|sections'))+' · '+o.examples.length+' '+e(tr('ví dụ|cases'))+' · '+o.questions.length+' '+e(tr('câu hỏi|questions'))+'</p><p><small>'+e(o.internalId)+'</small></p><button type="button" onclick="openDeepCourse(\''+m.course+'\','+unitMap[m.course].indexOf(m.id)+')">'+e(tr('Mở bài tương ứng|Open related lesson'))+'</button> <a href="'+outline+'#page='+m.pdfPage+'" target="_blank" rel="noopener noreferrer">'+e(tr('Đối chiếu nguồn|Check source'))+'</a></article>').join('')+'</section>').join('')+'</details>';
  }
  window.CFA_MODULE_REGISTRY={register,attachFormulas,renderCoverage,S,C,F,Q,outline,errata};
  window.CFA_CURRICULUM_MODULES=modules;
})();
