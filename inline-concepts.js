/* In-context concept links. Existing lesson prose stays readable and selectable. */
(function(){
'use strict';
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const regexEscape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const norm=s=>String(s).normalize('NFC').toLocaleLowerCase();
const lang=()=>document.documentElement.lang==='en'?1:0;
const local=(c,u)=>(window.CFA_CONCEPT_DEPTH||[]).filter(x=>x.course===c&&x.lesson===u);
// Resolve an alias to its local lesson definition before broader cross-topic entries.
const available=(c,u)=>[...local(c,u),...(window.CFA_CONCEPT_DEPTH||[]).filter(x=>x.crossLink&&(x.course!==c||x.lesson!==u))];
const part=(s,i)=>String(s??'').split('|')[i]??String(s??'').split('|')[0];
const tokenize=s=>norm(s).match(/[\p{L}\p{N}]+/gu)||[];
function matcher(items){
 const map=new Map();
 for(const x of items)for(const alias of x.aliases||[])if(!map.has(norm(alias)))map.set(norm(alias),x);
 const keys=[...map.keys()].sort((a,b)=>b.length-a.length);
 return {map,pattern:keys.length?new RegExp('(?<![\\p{L}\\p{N}_])(?:'+keys.map(regexEscape).join('|')+')(?![\\p{L}\\p{N}_])','giu'):null};
}
function hits(text,m){return m.pattern?[...String(text).matchAll(m.pattern)].map(v=>({match:v,concept:m.map.get(norm(v[0]))})):[]}
function chip(x,label,i){
 return '<span class="cd-concept-chip cd-inline-concept" role="link" tabindex="0" data-concept-key="'+esc(x.id)+'" data-concept-title="'+esc(part(x.title,i))+'" data-concept-preview="'+esc(part(x.preview||x.text,i))+'"><span class="cd-chip-label">'+esc(label)+'</span></span>';
}
function render(text,c,u,i=lang()){
 text=String(text??'');const m=matcher(available(c,u)),matches=hits(text,m);
 if(!matches.length)return window.CFA_HIGHLIGHT?window.CFA_HIGHLIGHT(text):esc(text);
 let out='',last=0,seen=new Set(),highlightCount=0;
 function gap(t){
  if(!window.CFA_HIGHLIGHT||highlightCount>=3)return esc(t);
  const html=window.CFA_HIGHLIGHT(t);
  return html.replace(/<mark class="inline-study-keyword">([\s\S]*?)<\/mark>/g,(whole,inside)=>{if(highlightCount>=3)return inside;highlightCount++;return whole});
 }
 for(const {match:v,concept:x} of matches){
  if(!x||seen.has(norm(v[0])))continue;
  out+=gap(text.slice(last,v.index))+chip(x,v[0],i);last=v.index+v[0].length;seen.add(norm(v[0]));
 }
 return out+gap(text.slice(last));
}
const stop=new Set('the and for with from that this into when what than how of in to a an or is are as be on by at it và của là các một những cho trong khi với từ theo không được có vào về bằng'.split(' '));
function sectionScore(x,s){
 const tokens=new Set(tokenize(s.title+' '+s.text).filter(w=>w.length>2&&!stop.has(w)));
 const titleTokens=tokenize(x.title+' '+(x.aliases||[]).join(' ')).filter(w=>w.length>2&&!stop.has(w));
 const previewTokens=tokenize(x.preview||x.text).filter(w=>w.length>2&&!stop.has(w));
 return titleTokens.reduce((n,w)=>n+(tokens.has(w)?4:0),0)+previewTokens.reduce((n,w)=>n+(tokens.has(w)?1:0),0);
}
function sections(chapter,c,u,i=lang()){
 const items=local(c,u),m=matcher(available(c,u)),parts=chapter.sections||[];
 const present=new Set(parts.flatMap(p=>hits(part(p.text,i),m).map(h=>h.concept?.id)));
 const missing=items.filter(x=>!present.has(x.id)),extras=parts.map(()=>[]);
 for(const x of missing){
  let best=0,score=-Infinity;
  parts.forEach((p,index)=>{const value=sectionScore(x,p)-extras[index].length*3;if(value>score){score=value;best=index}});
  if(parts.length)extras[best].push(x);
 }
 return parts.map((p,index)=>{
  let html=render(part(p.text,i),c,u,i);
  if(extras[index].length){
   const links=extras[index].map(x=>chip(x,part(x.title,i),i));
   const conjunction=i?' and ':' và ';
   const joined=links.length>1?links.slice(0,-1).join(', ')+conjunction+links.at(-1):links[0];
   html+=' '+(i?'For the related mechanism, see ':'Để hiểu cơ chế liên quan, xem ')+joined+'.';
  }
  return html;
 });
}
window.CFA_INLINE_CONCEPTS={render,sections};
})();
