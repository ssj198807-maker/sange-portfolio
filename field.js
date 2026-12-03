const compare=document.querySelector('#compare');
compare.onclick=()=>{
  const shown=document.querySelector('#diff').classList.toggle('mismatch');
  compare.textContent=shown?'重新查看样单':'核对这张单';
  document.querySelector('#answer').textContent=shown?'第 2 件需复核：订单后缀 2RS，实物标签为 ZZ。请客服确认后放行。':'待核对 · 共 2 件';
};
function revealRecord(){
  const target=document.getElementById(location.hash.slice(1));
  if(!target?.matches('article,#work'))return;
  document.querySelector('#archive').open=true;
  if(target.matches('article')){
    if(target.hidden)document.querySelector('.filters button').click();
    target.querySelector('details').open=true;
  }
  requestAnimationFrame(()=>target.scrollIntoView());
}
window.addEventListener('hashchange',revealRecord);
revealRecord();
const brief=document.querySelector('#brief'), feedback=document.querySelector('#feedback');
const drafts=new Map();
let currentBrief='';
document.querySelectorAll('[data-brief]').forEach(button=>button.onclick=()=>{
  drafts.set(currentBrief,brief.value);
  currentBrief=button.dataset.brief;
  brief.value=drafts.get(currentBrief)??currentBrief;
  document.querySelector('#draft').hidden=false;
  feedback.textContent='';
  brief.focus();
});
document.querySelector('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(brief.value);feedback.textContent='已复制，可粘贴到微信。'}
  catch{brief.focus();brief.select();feedback.textContent='已选中，请使用系统复制。'}
};
