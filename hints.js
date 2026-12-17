/* V2.9.1 — Question-specific coaching, shared chamber budget, separate bonus scoring. */
(() => {
'use strict';
const hints = {
  "1": [
    "Step 1: Use the triangle angle sum: a + 90° + 13° = 180°.\nStep 2: Subtract the two known angles: a = 180 − 90 − 13.\nStep 3: Calculate a and select the matching answer.",
    "Step 1: Locate w and z. They are opposite angles formed by the same two intersecting lines (vertical angles).\nStep 2: Vertical angles have equal measures: z = w.\nStep 3: Use the given value of w. Do not subtract from 180°.",
    "Step 1: Let x be the length of each of the equal parts.\nStep 2: Write the total length: 47 + x + x = 115, or 2x = 115 − 47.\nStep 3: Subtract 47 and divide by 2 to find x.",
    "Step 1: The angles x and y are vertical angles, so set their expressions equal: 6k + 13 = 8k − 29.\nStep 2: Move the terms: 42 = 2k, so k = 21.\nStep 3: Substitute into y: y = 8(21) − 29 = 139°.\nStep 4: Angles y and z are same-side interior angles on parallel lines. Calculate z = 180 − 139.",
    "Step 1: At the intersection of k and n, x and the 145° angle are directly opposite, not next to each other.\nStep 2: Opposite (vertical) angles have equal measures.\nStep 3: Choose the statement that says how x compares with the given angle.",
    "Step 1: Angles 1 and 2 are opposite angles at the same intersection.\nStep 2: Vertical angles are congruent: m∠2 = m∠1.\nStep 3: Use the given measure of angle 1, not its supplement.",
    "Step 1: An acute angle and an obtuse angle are supplementary: their sum is 180°. Find the obtuse-angle expression: 180 − (9x − 560) = 740 − 9x.\nStep 2: Add one acute angle and three obtuse angles: (9x − 560) + 3(740 − 9x).\nStep 3: Distribute the 3: 9x − 560 + 2220 − 27x.\nStep 4: Combine like terms and compare with −18x + w. The constant term is w; you do not need to solve for x.",
    "Step 1: Since m and n are parallel, the angle corresponding to 33° at line m is also 33°.\nStep 2: That angle and x form a linear pair (a straight angle): x + 33 = 180.\nStep 3: Calculate x = 180 − 33.",
    "Step 1: Transfer the 110° angle to its corresponding position at line s. Its measure stays 110°.\nStep 2: The corresponding angle and x form a straight angle: x + 110 = 180.\nStep 3: Subtract 110 from 180 to find x."
  ],
  "2": [
    "Step 1: The area formula is A = πr², not the circumference formula 2πr.\nStep 2: Substitute the radius 43: A = π(43)².\nStep 3: Multiply 43 by 43, keep π, and choose the matching expression.",
    "Step 1: Angle ROS has vertex O, the center of the circle. It is a central angle.\nStep 2: Central angle measure = intercepted arc measure.\nStep 3: Use the given arc RS measure directly; an inscribed angle, not a central angle, would be half.",
    "Step 1: Circle form: (x − h)² + (y − k)² = r². The original equation gives center (0,1) and r² = 49.\nStep 2: A shift down 2 changes the center to (0, 1 − 2). The radius is unchanged.\nStep 3: Insert the new center into (x − 0)² + [y − (1 − 2)]² = 49. Simplify the sign inside the y-parentheses and match a choice.",
    "Step 1: P is the center, so PQ and PR are radii: both are 9 inches.\nStep 2: The perimeter is PQ + PR + QR = 31. Substitute: 9 + 9 + QR = 31.\nStep 3: Calculate QR = 31 − 18.",
    "Step 1: Read the center and radius from the original equation: center (−2,0), r = √9 = 3.\nStep 2: Move the center down 6 units: (−2, 0 − 6). Double the radius: r = 2(3).\nStep 3: Set up (x − (−2))² + (y − (0 − 6))² = [2(3)]².\nStep 4: Simplify the signs and squared radius (note that doubling r multiplies r² by 4); match the equation.",
    "Step 1: Area = πr². Substitute 2.1 for the radius: A = π(2.1)².\nStep 2: The question writes area as bπ, so b is the number multiplying π.\nStep 3: Calculate 2.1 × 2.1. Enter that number only.",
    "Step 1: Use A = πr² for each circle. The ratio is A_B/A_A = π(129n)² / [π(3n)²].\nStep 2: Cancel π and n² to obtain (129/3)² = 43².\nStep 3: Square 43 to find the area multiplier.",
    "Step 1: Angle T = 2π/3 + 5π/12. Use denominator 12: 8π/12 + 5π/12 = 13π/12.\nStep 2: To convert radians to degrees, multiply by 180/π.\nStep 3: Cancel π: angle T = 13 × 180/12. Calculate the degree measure.",
    "Step 1: A circle intersects the y-axis exactly once when it is tangent to that axis. The center's horizontal distance from x = 0 must equal the radius.\nStep 2: All choices have r² = 16, so r = √16.\nStep 3: For each equation (x − h)² + (y − k)² = 16, read h. Choose the one where |h| equals √16 (not where k equals the radius).",
    "Step 1: The diameter endpoints are (2,4) and (2,14). The x-coordinates match, so this is a vertical diameter.\nStep 2: Diameter = |14 − 4| = 10.\nStep 3: The radius is half the diameter: r = 10/2. Calculate r."
  ],
  "3": [
    "Step 1: Use SOH-CAH-TOA: tan x = opposite leg / adjacent leg.\nStep 2: The angle x is at the top of the triangle. Its opposite leg is the horizontal side; its adjacent leg is the vertical side.\nStep 3: Place the horizontal side length over the vertical side length and match the choice.",
    "Step 1: cos K = adjacent/hypotenuse = 24/51, so take JK = 24 and KL = 51.\nStep 2: Find JL (the missing leg) with JL² = 51² − 24² = 2025.\nStep 3: For angle L, JL is the adjacent leg and KL is the hypotenuse. Calculate cos L = √2025 / 51.",
    "Step 1: Use CAH: cos A = adjacent leg / hypotenuse.\nStep 2: At angle A, AC is the adjacent leg and AB is the hypotenuse (opposite the right angle).\nStep 3: Use the two labeled lengths, AC over AB, and match the ratio without finding the third side.",
    "Step 1: The two legs are 2√2 and 6√2. The longest side, √80, is the hypotenuse.\nStep 2: Use triangle area = ½(base)(height): A = ½(2√2)(6√2).\nStep 3: Multiply the coefficients and use √2 × √2 = 2. Simplify ½ × 2 × 6 × 2.",
    "Step 1: Use CAH: cos x = adjacent leg / hypotenuse.\nStep 2: The vertical leg touches x, and the slanted side is the hypotenuse (opposite the 90° angle).\nStep 3: Write the vertical side's labeled length over the slanted side's length. Enter the fraction.",
    "Step 1: Angle A = 180 − 90 − 30 = 60°.\nStep 2: A 30-60-90 triangle has short leg = 54/2 = 27 and long leg = 27√3.\nStep 3: Use tan A = opposite/adjacent. The long leg is opposite A, so simplify (27√3)/27.",
    "Step 1: AB and BC are the legs because angle B is 90°. AC is the hypotenuse.\nStep 2: AC² = (10√37)² + (24√37)² = 100(37) + 576(37) = 676(37).\nStep 3: Take the square root: AC = √676 × √37. Calculate √676 and keep √37.",
    "Step 1: tan X = YZ/XZ = 12/35. Since YZ = 24, the side scale factor is 24/12 = 2.\nStep 2: XZ = 35(2) = 70. Use the Pythagorean theorem: XY = √(24² + 70²) = √5476.\nStep 3: Add all three sides: perimeter = 24 + 70 + √5476. Evaluate the square root and sum.",
    "Step 1: Use SOH: sin A = opposite leg / hypotenuse.\nStep 2: BC is opposite angle A; AB is the hypotenuse because it is opposite the right angle at C.\nStep 3: Put BC's length over AB's length, then choose the matching fraction.",
    "Step 1: Pythagorean theorem: c² = 24² + 21² = 576 + 441 = 1017.\nStep 2: The hypotenuse is written c = 3√d. Squaring gives c² = 9d.\nStep 3: Set 9d = 1017 and divide by 9 to find d.",
    "Step 1: Angles R and S sum to 90°, so they are complementary.\nStep 2: Cofunction identity: cos(S) = sin(90° − S) = sin(R).\nStep 3: Choose the expression that matches the given sine of R; do not take its reciprocal.",
    "Step 1: The triangle is equilateral, so each side is 624/3 = 208 cm.\nStep 2: An altitude splits the triangle into two 30-60-90 triangles. The short leg is 208/2.\nStep 3: The height equals (208/2)√3. The question writes the height as k√3, so calculate the coefficient k."
  ],
  "4": [
    "Step 1: Reflecting across the y-axis negates x and keeps y: (x,y) → (−x,y).\nStep 2: Start with A(2,−5). The new point is (−(2), −5).\nStep 3: Simplify the sign on the first coordinate only; select the new point.",
    "Step 1: A 90° counterclockwise rotation about the origin uses (x,y) → (−y,x).\nStep 2: Start with P(3,4). Move the old y-coordinate to the first position and negate it; move the old x-coordinate to the second position.\nStep 3: Substitute: (−(4), 3). Choose the resulting ordered pair.",
    "Step 1: A 180° rotation about the origin uses (x,y) → (−x,−y).\nStep 2: All four original vertices have positive x- and y-coordinates, so all four images must have negative x- and y-coordinates.\nStep 3: Check which answer becomes one of the original four vertices if you negate both coordinates again.",
    "Step 1: A translation right 3 and down 2 means (x,y) → (x + 3, y − 2).\nStep 2: Use B(1,3), not A or C. Substitute: B′ = (1 + 3, 3 − 2).\nStep 3: Calculate both coordinates and match the choice.",
    "Step 1: Start with (3,3). Reflection over the x-axis uses (x,y) → (x,−y), giving (3,−3).\nStep 2: A translation 2 units left subtracts 2 from x only.\nStep 3: Final point = (3 − 2, −3). Simplify and select the coordinate pair."
  ],
  "5": [
    "Step 1: Let x be the third side. The two congruent sides are each 24 inches.\nStep 2: Perimeter equation: 24 + 24 + x = 83, so 48 + x = 83.\nStep 3: Subtract 48 to find x.",
    "Step 1: Angles UVS and RVS form a linear pair: ∠UVS = 180 − 41 = 139°.\nStep 2: In triangle UVS, ∠U = 180 − 139 − 29 = 12° because ∠VST is the same angle as ∠VSU.\nStep 3: In triangle UTR, RT = TU. The base angles at U and R are equal; each is 12°.\nStep 4: Find x at T using the triangle sum: x = 180 − 2(12).",
    "Step 1: The triangle names give the correspondence: E ↔ J, F ↔ K, G ↔ L.\nStep 2: Congruent corresponding angles have equal measures.\nStep 3: Look up the given measure of the angle that matches J. Do not add or subtract angles.",
    "Step 1: Angle B is 90° and angle A is 18°. Therefore ∠C = 180 − 90 − 18.\nStep 2: Congruent triangles ABC and DEF match C with F.\nStep 3: Calculate angle C; F has the same measure.",
    "Step 1: We already know ∠B = ∠E and ∠C = ∠F. Two angles alone prove similarity, not congruence.\nStep 2: For ASA congruence, compare the corresponding sides between the two marked angles.\nStep 3: Identify the side connecting B and C and the matching side connecting E and F. Select the option that supplies both lengths, so you can compare them."
  ],
  "6": [
    "Step 1: Similar figures have matching angle measures even when their side lengths are different.\nStep 2: Match P′ to P using the stated correspondence.\nStep 3: Use the given measure of its corresponding angle. The side-length multiplier of 3 does not change any angle.",
    "Step 1: In right triangle PQR, ∠R = 90° and ∠Q = 18°. Write ∠P = 180 − 90 − 18.\nStep 2: Since the triangles are similar and P corresponds to S, ∠S = ∠P.\nStep 3: Calculate the missing angle and choose the matching value.",
    "Step 1: Keep length/width = 35/10 = 3.5.\nStep 2: If width increases by 7, the length must also increase by the same ratio: ΔL/7 = 3.5.\nStep 3: Multiply 3.5 × 7 and choose the increase (not decrease).",
    "Step 1: A linear scale factor of 6 multiplies both the length and width by 6.\nStep 2: Area scale factor = 6² = 36.\nStep 3: New area = 54 × 36. Calculate the product.",
    "Step 1: The parallel sides LM and PQ and the vertical angles at R establish similar triangles LMR and QPR.\nStep 2: Corresponding sides MR ↔ RP and LR ↔ RQ give RQ/7 = 11/6.\nStep 3: Cross-multiply: 6(RQ) = 77, so RQ = 77/6.\nStep 4: LQ = LR + RQ = 7 + 77/6. Change 7 to 42/6 and add the numerators.",
    "Step 1: CE = 2AE, so AC = AE + CE = 3AE.\nStep 2: DE is parallel to BC, so triangles ADE and ABC are similar. Their side ratios give DE/BC = AE/AC = 1/3.\nStep 3: Substitute BC = 162: DE/162 = 1/3. Calculate DE = 162/3.",
    "Step 1: The given ratio is XY : ZV = 6 : 1. This means XY = 6(ZV).\nStep 2: Substitute XY = 102: 102 = 6(ZV).\nStep 3: Divide both sides by 6 to find ZV.",
    "Step 1: In similar triangles, corresponding angle measures are equal. The problem states F ↔ J.\nStep 2: Therefore ∠F = ∠J, and their sine values are equal.\nStep 3: Choose the expression matching the given sin(F); the side lengths may differ, but the ratios stay the same.",
    "Step 1: Use the correspondence X ↔ R, Y ↔ S, Z ↔ T.\nStep 2: Similarity preserves angle measures, even though 2XY = RS.\nStep 3: Use the given measure of the angle corresponding to T; do not double or halve it.",
    "Step 1: The model has a linear scale factor of 1/10.\nStep 2: Area scales by the square of the linear factor: (1/10)² = 1/100.\nStep 3: Model area = 600 × (1/100). Evaluate.",
    "Step 1: An enlarged triangle must have side lengths greater than the original lengths, so the scale factor k must be greater than 1.\nStep 2: For positive fractions, k > 1 only when the numerator exceeds the denominator.\nStep 3: Compare the listed fractions with 1; reject 1, 0 and any fraction less than 1.",
    "Step 1: In triangle ABC, BC/AB = sin(32°) because BC is opposite ∠A and AB is the hypotenuse.\nStep 2: Find ∠E in triangle DEF: 180 − 90 − 58 = 32°.\nStep 3: Use sine at E: identify the side opposite E and the hypotenuse (opposite right angle F). Write their ratio and match an option.",
    "Step 1: In smaller right triangle CBD, CD² = 8² + 6² = 100, so CD = 10.\nStep 2: Because BD is parallel to AE, triangles CBD and CAE are similar. Scale factor = AE/BD = 18/6 = 3.\nStep 3: The corresponding hypotenuse is CE = 10 × 3. Calculate its length."
  ],
  "7": [
    "Step 1: For a rectangular prism, V = length × width × height.\nStep 2: The length is x, the width is x − 7 (7 less than the length), and the height is 9.\nStep 3: Substitute into V = (length)(width)(height) and choose the equivalent expression. Do not add the dimensions.",
    "Step 1: Find the surface-area ratio Y:X = 1450/58 = 25.\nStep 2: Linear scale factor = √25 = 5. Volume scale factor = 5³ = 125.\nStep 3: Y has volume 1250, so X has volume 1250/125.\nStep 4: The question asks for both volumes together: calculate 1250 + 1250/125.",
    "Step 1: Surface area of a rectangular prism: SA = 2(lw + lh + wh), because there are two of each rectangular face.\nStep 2: Substitute: SA = 2(28×15 + 28×16 + 15×16).\nStep 3: Multiply each pair to get 420, 448 and 240. Add them and double the sum.",
    "Step 1: Cone volume: V = (1/3)πr²h. The diameter is 6, so r = 6/2 = 3.\nStep 2: Substitute: V = (1/3)π(3²)(22) = (1/3)(9)(22)π.\nStep 3: The question writes V = nπ. Evaluate (9 × 22)/3 to get n.",
    "Step 1: The base is a square with side s, so its area is s². Volume = base area × height.\nStep 2: Substitute: 2016 = 14s². Divide by 14: s² = 144.\nStep 3: Take the positive square root of 144 to find the base edge.",
    "Step 1: Cylinder volume = πr²h. If radius is multiplied by a and height by b, the volume multiplier is a²b.\nStep 2: Test each proposed pair by squaring its radius multiplier and multiplying by the height multiplier.\nStep 3: For example, the first choice gives 8² × 7 = 448, which is not 392. Find the choice whose product equals 392.",
    "Step 1: Let s be a side of the square base. The two square faces and four side faces give K = 2s² + 4(90s) = 2s² + 360s.\nStep 2: Gluing removes two square faces, so 2K − 2s² = (92/47)K.\nStep 3: Rearrange: 2s² = (2/47)K, so K = 47s². Substitute: 2s² + 360s = 47s².\nStep 4: Subtract 2s² and divide by positive s: 360 = 45s. Divide by 45 to find s.",
    "Step 1: Cylinder volume: V = πr²h. The diameter is 22, so r = 11.\nStep 2: Substitute V = π(11²)(6) = 121 × 6 × π.\nStep 3: Multiply 121 by 6 and retain π; select the matching expression.",
    "Step 1: The box has no lid, so there are 5 exterior square faces, not 6.\nStep 2: One square face has area 29² = 841 square inches.\nStep 3: Total exterior area = 5 × 841. Calculate the product.",
    "Step 1: For a cylinder, volume = base area × height, so V = Bh.\nStep 2: Substitute V = 432 and B = 24: 432 = 24h.\nStep 3: Divide 432 by 24 to find the height."
  ]
};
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
 const info=document.createElement('p');info.className='hint-text';info.style.whiteSpace='pre-line';info.style.lineHeight='1.65';info.textContent=message;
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
