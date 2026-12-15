(()=>{
'use strict';
const boot=()=>{
 const dashboard=document.getElementById('dashboard');
 const track=document.getElementById('visual-track');
 if(!dashboard||!track)return;
 const steps=[...track.querySelectorAll('li')];
 let previous=null;
 const animate=(node,cls)=>{node.classList.remove(cls);void node.offsetWidth;node.classList.add(cls);setTimeout(()=>node.classList.remove(cls),1000);};
 function sync(){
  if(dashboard.hidden||config.practice)return;
  const cards=steps.map((_,i)=>document.getElementById('room-card-'+(i+1)));
  const current=cards.map(c=>c.classList.contains('completed')?'complete':c.classList.contains('locked')?'locked':'available');
  const teacher=typeof preview!=='undefined'&&preview;
  steps.forEach((step,i)=>{
   const status=teacher?'preview':current[i];
   if(step.dataset.status!==status){step.dataset.status=status;step.querySelector('small').textContent={complete:'Cleared',locked:'Locked',available:'Open',preview:'Preview'}[status];}
   if(previous&&!teacher){if(current[i]==='complete'&&previous[i]!=='complete'){animate(document.getElementById('key-'+(i+1)),'visual-key-pop');animate(cards[i],'visual-cleared');}else if(current[i]==='available'&&previous[i]==='locked'){animate(cards[i],'visual-unlock');}}
  });
  const count=current.filter(x=>x==='complete').length;
  const label=teacher?'Teacher preview — all chambers accessible':`${count} of 6 chambers cleared`;
  const summary=document.getElementById('visual-summary');if(summary.textContent!==label)summary.textContent=label;
  previous=current;
 }
 new MutationObserver(sync).observe(dashboard,{subtree:true,attributes:true,attributeFilter:['class','hidden']});sync();
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
