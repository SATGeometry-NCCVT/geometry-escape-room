/* V2.9 — Question-specific coaching, shared chamber budget, separate bonus scoring. */
(() => {
'use strict';
const hints = {
1:[
'The triangle has a right angle. Its three interior angles total 180°. Subtract both known angles: 180 − 90 − 13.',
'Look at z and the given angle w at the intersection. They are opposite, not adjacent. Vertical angles have equal measures.',
'Subtract the known 47 cm segment from the total of 115 cm. The two remaining equal segments share that difference equally.',
'Set the two vertical angle expressions equal: 6k + 13 = 8k − 29. Substitute k into either expression, then subtract that angle from 180° to find z.',
'Trace the angle directly opposite x at the intersection. Vertical angles are congruent, so use its marked measure rather than its supplement.',
'Angles 1 and 2 are a vertical pair. Compare their measures; there is no need to subtract from 180°.',
'Let a = 9x − 560. An obtuse angle at the same intersection is 180 − a. Expand a + 3(180 − a), substitute for a, and compare the constant term with −18x + w.',
'Use corresponding angles on the parallel lines to transfer the 33° angle. It forms a straight angle with x, so subtract 33 from 180.',
'Transfer the 110° angle using the parallel lines. Then use the linear-pair equation x + 110 = 180.'
],
2:[
'Use A = πr². The radius is 43, so square 43 and keep π in your answer.',
'A central angle and its intercepted arc have the same degree measure. Identify the marked arc; do not halve its measure as you would for an inscribed angle.',
'In (x − h)² + (y − k)² = r², the center is (h,k). Move the original center (0,1) down 2 units, keep r = 7, and substitute.',
'PQ and PR are both radii of 9 inches. The perimeter is 31 inches, so write 9 + 9 + QR = 31 and isolate QR.',
'The original center is (−2,0) and the radius is 3. Shift the center down 6 and double the radius. Substitute the new center and squared radius into standard circle form.',
'The coefficient b in bπ is the square of the radius. Calculate (2.1)².',
'Area is proportional to the square of the radius. Divide the larger radius by the smaller one, cancel n in (129n)/(3n), then square the ratio.',
'Add the two radian measures using denominator 12: 2π/3 + 5π/12. Multiply the sum by 180/π to convert to degrees.',
'A circle tangent to the y-axis has radius equal to the horizontal distance from its center to x = 0. For each option, compare |h| with √(r²).',
'The endpoints of the diameter have x-coordinates 4 and 14. Find the distance between them, then divide by 2.'
],
3:[
'Use TOA: tan x = opposite leg ÷ adjacent leg. Identify the two legs relative to angle x; do not include the hypotenuse.',
'The hypotenuse is 51 and one leg is 24. Find the other leg using √(51² − 24²). That new leg is adjacent to L; divide it by 51.',
'Use CAH: cos A = adjacent ÷ hypotenuse. Find the side touching A that is not the hypotenuse, then compare this ratio to the choices.',
'For the right triangle, the two perpendicular legs are 2√2 and 6√2. Set up area as ½ times their product; use √2 × √2 = 2.',
'Use CAH: cosine is the adjacent leg divided by the hypotenuse. Identify these relative to x and enter the resulting fraction.',
'First find angle A from 180° − 90° − 30°. Use the 30-60-90 side ratio 1 : √3 : 2 to form the tangent of that angle.',
'Use the Pythagorean theorem: AC = √[(10√37)² + (24√37)²]. Factor 37 out of the square root before simplifying.',
'Tan X = 12/35, so the legs have ratio 12:35. With opposite leg 24, find the scale factor, scale the adjacent leg, and use the Pythagorean theorem. Add all three sides.',
'Use SOH: sin A = opposite leg ÷ hypotenuse. Locate the leg across from A, and identify the longest side.',
'Compute c = √(24² + 21²). The problem writes c = 3√d, so square both sides and divide the sum of the two squares by 9.',
'Angles R and S are complementary in a right triangle. Use the cofunction relationship cos S = sin R and look for the matching expression.',
'Divide the equilateral triangle perimeter 624 by 3. An altitude splits it into two 30-60-90 triangles. Half the side times √3 is the altitude; find the coefficient of √3.'
],
4:[
'A reflection over the y-axis changes only the sign of x. Keep the original y-coordinate and reverse the horizontal position.',
'A 90° counterclockwise rotation around the origin follows (x,y) → (−y,x). Swap the coordinates and negate the original y-coordinate.',
'A 180° rotation about the origin changes the signs of BOTH coordinates. Apply (x,y) → (−x,−y) to the specified vertex.',
'Start at B(1,3). A translation right 3 and down 2 adds 3 to x and subtracts 2 from y.',
'Start at (3,3). Reflect across the x-axis by negating y. Then subtract 2 from the resulting x-coordinate.'
],
5:[
'An isosceles triangle has two equal sides. Use perimeter = 83: subtract the two 24-inch sides to find the third side.',
'The angle at V inside triangle UVS is 180 − 41. Find angle U using the triangle sum and the 29° angle. Since RT = TU, the two base angles of UTR are equal; subtract both from 180°.',
'Match the triangle names in their stated order. Locate the vertex corresponding to J; congruent triangles have equal corresponding angles.',
'Use the right triangle angle sum to find C: 180 − 90 − 18. Match C to its corresponding vertex in the other congruent triangle.',
'Two pairs of corresponding angles are already known. For ASA, the side between the two angles must correspond and have equal length. Identify that included side in each triangle.'
],
6:[
'Similar triangles preserve angle measures even when their side lengths differ. Match the vertex names in order to locate the corresponding angle.',
'Find P from 180 − 90 − 18. Then match the corresponding angles using the given similarity statement.',
'The length-to-width ratio is 35/10. Multiply the width increase of 7 by this ratio to find the length increase.',
'Area scales with the square of a linear scale factor. Multiply 54 by 6², not just by 6.',
'Use the similar triangles LMR and QPR. Set RQ/7 = 11/6. Solve for RQ and add LR = 7 to find LQ.',
'CE = 2AE, so the full AC is 3AE. Since DE is parallel to BC, the small-to-large scale factor is 1/3. Set DE/162 = 1/3.',
'Use the corresponding-side relationship XY/ZV = 6. Substitute XY = 102 and divide to isolate ZV.',
'Match F to J using the similarity statement. Similar triangles have equal corresponding angles, so their sine ratios match.',
'Find which angle in the other triangle corresponds to Z using the vertex order. The corresponding angle has the same measure, regardless of side-length scale.',
'The linear scale factor is 1/10. Square that factor and multiply the original area of 600 by the result.',
'An enlargement needs a positive scale factor greater than 1. Compare the numerator and denominator in each fraction to see which represents an increase.',
'Find the complementary angles from the marked 32° and 58°. Match the equal angles in the two right triangles and use sine = opposite/hypotenuse to compare ratios.',
'Find CD = √(8² + 6²). The larger-to-smaller linear factor is 18/6. Multiply CD by that factor to find CE.'
],
7:[
'A rectangular prism has V = length × width × height. The width is 7 less than x, the length is x, and height is 9. Write the product and compare with the choices.',
'Find the area ratio Y:X = 1450/58. Take its square root for the linear factor, then cube that factor for the volume ratio. Divide 1250 by the volume ratio and add the two volumes.',
'Use surface area = 2(lw + lh + wh). Substitute 2(28×15 + 28×16 + 15×16) and evaluate.',
'The diameter is 6, so halve it to get the radius. Substitute into V = (1/3)πr²h with height 22; enter the coefficient of π.',
'The square base has area s². Write 2016 = 14s², divide by 14, then take the positive square root.',
'For a cylinder, V = πr²h. Square each proposed radius multiplier, multiply by its proposed height multiplier, and find the product equal to 392.',
'Let s be the square base side. Each prism has K = 2s² + 360s. Joining removes two square faces, so 2K − 2s² = (92/47)K. Rearrange to K = 47s², substitute, and solve for positive s.',
'Halve the diameter to get radius 11. Substitute in V = πr²h using height 6. Multiply 11² by 6 and retain π.',
'An open cube has five faces, not six. Find the area of one square face with side 29, then multiply by 5.',
'For a prism, V = Bh. Use 432 = 24h and divide both sides by 24.'
]};
const challenge = {
1:'Rewrite equations as y = mx + b. Compare slopes, using the same slope for parallel lines and the negative reciprocal for perpendicular lines. Horizontal and vertical lines are perpendicular.',
2:'For the first wheel solve r² = 81. For the second wheel calculate (150/360) × 2 × 12. For the last wheel divide 146 by 2.',
3:'Find the first two sides with √(6² + 8²) and √(13² − 12²). For the third multiply 12 by 3/2; for the fourth multiply 20 by 2/5. Translate each result using A = 1 through Z = 26.',
4:'After reflecting across the y-axis you have (−2,−3). A 90° counterclockwise rotation maps (x,y) to (−y,x). Then apply the final translation (−1,+4).',
5:'Count the marked sides and angles. Two sides with their included angle use SAS; right triangles with marked hypotenuse and leg use HL. Two angles plus a side use ASA if included or AAS otherwise. AAA alone does not prove congruence.',
6:'For Lock 1 multiply 8 by 15/6. For Lock 2 take the square root of 350/126 and multiply by 21. For Lock 3 write h/56 = 5/8 and solve.',
7:'Alpha: calculate 3² × 8. Beta: cancel π from 48π = (1/3)π(4²)h, then solve for h. Gamma: calculate (4/3) × 6³.'
};
function entries(store,room){
 const records=Object.entries(store?.questionHints||{}).filter(([k])=>room==null||k.startsWith(room+'-'));
 const legacy=(store?.hints||[]).filter(id=>(room==null||id===room)&&!records.some(([k])=>k===id+'-challenge'));
 return records.concat(legacy.map(id=>[id+'-challenge',{seconds:0}]));
}
const count=(store,room)=>entries(store,room).length;
const seconds=store=>entries(store).reduce((sum,[,record])=>sum+(Number(record?.seconds)||0),0);
const seen=(store,key)=>Object.prototype.hasOwnProperty.call(store?.questionHints||{},key)||(key.endsWith('-challenge')&&(store?.hints||[]).includes(Number(key.split('-')[0])));
function refresh(){document.querySelectorAll('[data-room-hint]').forEach(el=>el.refreshHint?.());document.querySelectorAll('[data-hint-budget]').forEach(el=>el.refreshHint?.());}
function budget(root,room,store){
 if(preview||!config.hints)return;
 const p=document.createElement('p');p.className='hint-budget';p.dataset.hintBudget='';p.setAttribute('role','status');
 p.refreshHint=()=>{const n=Math.max(0,config.hintLimit-count(store,room));p.textContent='💡 Hints remaining in this chamber: '+n+' / '+config.hintLimit+' · +'+config.hintPenalty+' seconds per new hint';};root.append(p);p.refreshHint();
}
function mount(root,room,index,{store=state,save=saveProgress,locked=()=>false,active=()=>activeRoom===room}={}){
 const message=index==='challenge'?challenge[room]:hints[room]?.[index-1];
 if(!message||(!preview&&!config.hints))return;
 const key=room+'-'+index;
 const wrap=document.createElement('div');wrap.className='question-hint';wrap.dataset.roomHint=String(room);
 const button=document.createElement('button');button.type='button';button.className='hint-button';
 const info=document.createElement('p');info.className='hint-text';info.textContent=message;
 let opened=!preview&&seen(store,key);
 const name=index==='challenge'?'challenge':'question '+index;
 wrap.refreshHint=()=>{
   const claimed=seen(store,key), remaining=Math.max(0,config.hintLimit-count(store,room));
   info.hidden=!opened;
   button.setAttribute('aria-expanded',String(opened));
   button.setAttribute('aria-label',(opened?'Hide':claimed||preview?'Show':'Use')+' hint for '+name);
   button.disabled=!preview&&!claimed&&(remaining===0||locked()||!active());
   button.textContent=opened?'Hide hint':preview?'Preview hint':claimed?'Show hint (free)':locked()?'Question solved':remaining===0?'No hints remaining':'💡 Use hint ('+remaining+' left · +'+config.hintPenalty+'s)';
 };
 button.onclick=()=>{
  if(preview||seen(store,key)){opened=!opened;wrap.refreshHint();return;}
  if(!active()||locked()||!config.hints||count(store,room)>=config.hintLimit)return;
  const remaining=config.hintLimit-count(store,room);
  if(!confirm('Use one of your '+remaining+' remaining hints in this chamber? This adds '+config.hintPenalty+' seconds to your adjusted time. Reopening this hint is free.'))return;
  (store.questionHints||={})[key]={seconds:config.hintPenalty};
  opened=true;save();refresh();
 };
 wrap.append(button,info);root.append(wrap);wrap.refreshHint();
}
window.geometryHints={mount,budget,count,seconds,refresh,hints,challenge};
})();
