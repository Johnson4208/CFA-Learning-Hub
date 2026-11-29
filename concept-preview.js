/* Hover and keyboard preview; touch/click opens the existing Concept Library. */
(function(){
'use strict';
let active=null,tip=null,hideTimer=0;
const chipOf=node=>node?.closest?.('.cd-concept-chip')||null;
const clear=()=>{if(hideTimer)clearTimeout(hideTimer);hideTimer=0};
function hide(){
 clear();if(active)active.removeAttribute('aria-describedby');active=null;
 if(tip)tip.hidden=true;
}
function delayedHide(){clear();hideTimer=setTimeout(hide,160)}
function position(){
 if(!active||!tip||tip.hidden)return;
 const r=active.getBoundingClientRect(),vw=document.documentElement.clientWidth,vh=document.documentElement.clientHeight;
 if(!active.isConnected||r.bottom<0||r.top>vh||r.right<0||r.left>vw){hide();return}
 const host=active.closest('#course-unit-detail');
 if(host){const h=host.getBoundingClientRect();if(r.bottom<=h.top||r.top>=h.bottom){hide();return}}
 const w=tip.offsetWidth,h=tip.offsetHeight,pad=12,gap=7;
 const left=Math.max(pad,Math.min(r.left+(r.width-w)/2,vw-w-pad));
 let top=r.bottom+gap;
 if(top+h>vh-pad&&r.top-gap-h>=pad)top=r.top-gap-h;
 top=Math.max(pad,Math.min(top,vh-h-pad));
 tip.style.left=left+'px';tip.style.top=top+'px';
}
function show(chip){
 if(!chip?.isConnected)return;
 clear();
 if(active!==chip&&active)active.removeAttribute('aria-describedby');
 active=chip;
 if(!tip){
  tip=document.createElement('div');tip.id='cd-preview-tooltip';tip.className='cd-preview-pop';tip.setAttribute('role','tooltip');tip.hidden=true;
  const title=document.createElement('strong'),body=document.createElement('p'),hint=document.createElement('small');tip.append(title,body,hint);document.body.append(tip);
  tip.addEventListener('pointerenter',clear);
  tip.addEventListener('pointerleave',()=>{if(document.activeElement!==active)delayedHide()});
 }
 tip.children[0].textContent=chip.dataset.conceptTitle||chip.querySelector('.cd-chip-label').textContent;
 tip.children[1].textContent=chip.dataset.conceptPreview;
 tip.children[2].textContent=document.documentElement.lang==='en'?'Click the concept for full explanation and examples.':'Bấm vào khái niệm để xem giải thích đầy đủ và ví dụ.';
 tip.hidden=false;chip.setAttribute('aria-describedby',tip.id);position();
}
document.addEventListener('pointerover',event=>{const chip=chipOf(event.target);if(event.pointerType!=='touch'&&chip&&!chip.contains(event.relatedTarget))show(chip)});
document.addEventListener('pointerout',event=>{const chip=chipOf(event.target);if(chip&&active===chip&&!chip.contains(event.relatedTarget)&&document.activeElement!==chip)delayedHide()});
document.addEventListener('focusin',event=>{const chip=chipOf(event.target);if(chip)show(chip);else if(active&&!tip?.contains(event.target))hide()});
document.addEventListener('focusout',event=>{if(chipOf(event.target)===active&&!tip?.contains(event.relatedTarget))hide()});
function open(chip){hide();window.CFA_CONCEPT_LIBRARY?.openKey(chip.dataset.conceptKey)}
document.addEventListener('click',event=>{const chip=chipOf(event.target);if(!chip||window.getSelection?.()?.toString())return;open(chip)});
document.addEventListener('keydown',event=>{const chip=chipOf(event.target);if(chip&&(event.key==='Enter'||event.key===' ')){event.preventDefault();open(chip)}});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&active){hide();event.preventDefault();event.stopImmediatePropagation()}},true);
document.addEventListener('scroll',position,true);window.addEventListener('resize',position);
window.CFA_CONCEPT_PREVIEW={hide};
})();
