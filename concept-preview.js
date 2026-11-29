/* Hover and keyboard preview; touch/click opens the existing Concept Library. */
(function(){
'use strict';
let active=null,tip=null,hideTimer=0,touchMode=false;
const coarse=()=>window.matchMedia('(pointer: coarse), (any-pointer: coarse) and (max-device-width:767px)').matches;
const chipOf=node=>node?.closest?.('.cd-concept-chip')||null;
const clear=()=>{if(hideTimer)clearTimeout(hideTimer);hideTimer=0};
function hide(){
 clear();if(active)active.removeAttribute('aria-describedby');active=null;
 if(tip){tip.hidden=true;tip.classList.remove('is-touch-preview')}touchMode=false;
}
function delayedHide(){clear();hideTimer=setTimeout(hide,160)}
function position(){
 if(!active||!tip||tip.hidden)return;
 if(touchMode&&(coarse()||window.matchMedia('(max-width:767px)').matches)){if(!active.isConnected)hide();return}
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
function show(chip,mobile=false){
 if(!chip?.isConnected)return;
 clear();
 if(active!==chip&&active)active.removeAttribute('aria-describedby');
 active=chip;touchMode=mobile;
 if(!tip){
  tip=document.createElement('div');tip.id='cd-preview-tooltip';tip.className='cd-preview-pop';tip.setAttribute('role','tooltip');tip.hidden=true;
  const title=document.createElement('strong'),body=document.createElement('p'),hint=document.createElement('small'),actions=document.createElement('div');actions.className='cd-touch-actions';
  const close=document.createElement('button'),details=document.createElement('button');close.type=details.type='button';close.onclick=hide;details.onclick=()=>{if(active)open(active)};actions.append(close,details);tip.append(title,body,hint,actions);document.body.append(tip);
  tip.addEventListener('pointerenter',clear);
  tip.addEventListener('pointerleave',()=>{if(document.activeElement!==active)delayedHide()});
 }
 tip.children[0].textContent=chip.dataset.conceptTitle||chip.querySelector('.cd-chip-label').textContent;
 tip.children[1].textContent=chip.dataset.conceptPreview;
 tip.children[2].textContent=document.documentElement.lang==='en'?'Click the concept for full explanation and examples.':'Bấm vào khái niệm để xem giải thích đầy đủ và ví dụ.';
 tip.classList.toggle('is-touch-preview',mobile);const en=document.documentElement.lang==='en';tip.children[2].hidden=mobile;tip.children[3].children[0].textContent=en?'Close':'Đóng';tip.children[3].children[1].textContent=en?'Full concept →':'Xem chi tiết →';tip.children[3].hidden=!mobile;
 tip.hidden=false;chip.setAttribute('aria-describedby',tip.id);position();
}
document.addEventListener('pointerover',event=>{const chip=chipOf(event.target);if(event.pointerType!=='touch'&&chip&&!chip.contains(event.relatedTarget))show(chip)});
document.addEventListener('pointerout',event=>{const chip=chipOf(event.target);if(chip&&active===chip&&!chip.contains(event.relatedTarget)&&document.activeElement!==chip)delayedHide()});
document.addEventListener('focusin',event=>{const chip=chipOf(event.target);if(chip&&!coarse())show(chip);else if(!chip&&active&&!tip?.contains(event.target))hide()});
document.addEventListener('focusout',event=>{if(chipOf(event.target)===active&&!tip?.contains(event.relatedTarget))hide()});
function open(chip){hide();window.CFA_CONCEPT_LIBRARY?.openKey(chip.dataset.conceptKey)}
document.addEventListener('click',event=>{const chip=chipOf(event.target);if(!chip||window.getSelection?.()?.toString()||document.body.classList.contains('cfa-pen-active'))return;if(coarse()||event.pointerType==='touch'){show(chip,true);return}open(chip)});
document.addEventListener('keydown',event=>{const chip=chipOf(event.target);if(chip&&(event.key==='Enter'||event.key===' ')){event.preventDefault();open(chip)}});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&active){hide();event.preventDefault();event.stopImmediatePropagation()}},true);
document.addEventListener('pointerdown',event=>{if(touchMode&&!tip?.contains(event.target)&&!chipOf(event.target))hide()});
document.addEventListener('scroll',position,true);window.addEventListener('resize',position);
window.CFA_CONCEPT_PREVIEW={hide};
})();
