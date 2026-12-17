
"use strict";

/* ========================================
   STARK MATH LAB
   ESCAPE THE VAULT - GAME ENGINE
======================================== */

const params = new URLSearchParams(location.search);
const classroomMode = params.has("classroom");
function readConfig(){
 let c={}; try{c=JSON.parse(params.get('classroom')||'{}')||{};}catch(e){}
 const selected=Array.isArray(c.rooms)?[...new Set(c.rooms.filter(n=>Number.isInteger(n)&&n>=1&&n<=7))]:[];
 return {practice:c.mode==='practice'&&selected.length>0, selected, id:typeof c.id==='string'&&/^[a-z0-9-]{1,60}$/.test(c.id)?c.id:'default', teacher:String(c.teacher||'').slice(0,80),school:String(c.school||'').slice(0,80), days:[1,2,0].includes(c.days)?c.days:2, minutes:[45,60,75,90,120,180].includes(c.minutes)?c.minutes:90, approval:c.approval===true, hints:c.hints!==false,hintLimit:[1,2,3,5].includes(c.hintLimit)?c.hintLimit:3,hintPenalty:[0,30,60,90,120].includes(c.hintPenalty)?c.hintPenalty:60,bonus:c.bonus!==false, penalty:[0,30,60,120].includes(c.penalty)?c.penalty:60,cooldown:[0,15,30,60].includes(c.cooldown)?c.cooldown:30,pinHash:/^[a-f0-9]{64}$/.test(c.pinHash)?c.pinHash:'', legacyPin:/^\d{4}$/.test(c.pin)?c.pin:''};
}
const config=readConfig();
const STORAGE_KEY='starkGeometryPublic22:'+config.id+(config.practice?':practice':'');

const rooms = [
    {
        id: 1,
        name: "The Labyrinth",
        topic: "Parallel and Perpendicular Lines",
        total: 9
    },
    {
        id: 2,
        name: "The Riddle Chamber",
        topic: "Circles",
        total: 10
    },
    {
        id: 3,
        name: "The Cipher Room",
        topic: "Trigonometry",
        total: 12
    },
    {
        id: 4,
        name: "The Hidden Coordinates",
        topic: "Transformations",
        total: 5
    },
    {
        id: 5,
        name: "The Logic Chamber",
        topic: "Congruence",
        total: 5
    },
    {
        id: 6,
        name: "The Combination Lock",
        topic: "Similarity",
        total: 13
    }
];

if(config.practice&&config.selected.includes(7)) rooms.push({id:7,name:'The Reactor Room',topic:'Volume & Surface Area',total:10});
const assignedRooms=rooms.filter(r=>!config.practice||config.selected.includes(r.id));
const TOTAL_QUESTIONS=assignedRooms.reduce((n,r)=>n+r.total,0);
const ROOM_TOTAL=assignedRooms.length;

let activeRoom = null;
const preview = !classroomMode && params.get("preview") === "1";
window.geometryTeacherPreview = preview;
const hasPin = !!(config.pinHash || config.legacyPin);
async function hashPin(id,pin){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id+':'+pin));
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
}
async function verifyPin(pin){
 if(!/^\d{4}$/.test(pin||''))return false;
 if(config.pinHash)return (await hashPin(config.id,pin))===config.pinHash;
 return !!config.legacyPin && pin===config.legacyPin;
}
let approvalRequired = config.approval && hasPin;
let state = loadProgress();

const $ = id => document.getElementById(id);

/* ========================================
   CREATE AND SAVE GAME STATE
======================================== */

function newGame(teamName) {
    return {
        teamName: teamName,
        approvalRequired: approvalRequired, pending: {}, pausedAt: null, pausedMs: 0, day2: config.practice||config.days!==2,
        answers: {},
        completedRooms: [],
        keys: {},
        hints: [], questionHints: {},
        incorrectAttempts: 0,
        startedAt: Date.now(),
        finishedAt: null,
        escaped: false
    };
}

function loadProgress() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return null;

        const data = JSON.parse(saved);

        if (
            typeof data.teamName !== "string" ||
            !Array.isArray(data.completedRooms) ||
            !Array.isArray(data.hints) ||
            !data.answers ||
            !data.keys
        ) {
            return null;
        }

        if(data.completedRooms.includes(4)) data.day2=true;
        if(!config.practice&&data.completedRooms.includes(3)&&!data.day2&&!data.pausedAt) data.pausedAt=Date.now();
        return data;
    } catch (error) {
        return null;
    }
}

function saveProgress() {
    if (!state || preview) return;

    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(state)
        );

        $("save-status").textContent =
            "✓ Progress saved on this device.";
    } catch (error) {
        $("save-status").textContent =
            "Warning: Browser storage is unavailable.";
    }
}

/* ========================================
   TEAM REGISTRATION
======================================== */

function startMission() {
    const teamName = $("team-name").value.trim();

    if (!teamName) {
        alert("Enter a team codename to begin.");
        $("team-name").focus();
        return;
    }

    if (state) {
        const confirmed = confirm(
            "Starting a new mission will erase the " +
            "previous team's saved progress. Continue?"
        );

        if (!confirmed) return;
    }

    state = newGame(teamName);
    saveProgress();
    showDashboard();
}

function resumeMission() {
    if (!state) return;

    if (state.escaped) {
        showVictory();
    } else {
        showDashboard();
    }
}

/* ========================================
   SCREEN NAVIGATION
======================================== */

function showScreen(screenId) {
    const screens = [
        "team-setup",
        "dashboard",
        "room-screen",
        "final-screen",
        "victory-screen"
    ];

    screens.forEach(id => {
        $(id).hidden = id !== screenId;
    });

    const introVisible = screenId === "team-setup";
    $("public-access").hidden=!introVisible || classroomMode;
    if(!introVisible) $("teacher-setup").hidden=true;

    document.querySelector(".hero").hidden =
        !introVisible||config.practice;

    document.querySelector(".briefing").hidden =
        !introVisible||config.practice;

    window.scrollTo(0, 0);
}

function showDashboard() {
    activeRoom = null;
    showScreen("dashboard");
    updateDashboard();
    updateTeacherPanel();
    saveProgress();
}

/* ========================================
   PROGRESS TRACKING
======================================== */

function correctQuestionCount() {
    if (!state) return 0;

    return Object.values(state.answers)
        .filter(value => value === true).length;
}

function roomQuestionCount(roomId) {
    if (!state) return 0;

    return Object.entries(state.answers)
        .filter(([key, value]) =>
            key.startsWith(roomId + "-") &&
            value === true
        ).length;
}

function isRoomUnlocked(roomId) {
    return config.practice ? config.selected.includes(roomId) : preview || ((roomId < 4 || state.day2 === true || (state.completedRooms.includes(4))) && (roomId === 1 || state.completedRooms.includes(roomId - 1)));
}

function isRoomComplete(roomId) {
    return state.completedRooms.includes(roomId);
}

function updateDashboard() {
    if (!state) return;

    const correct = correctQuestionCount();
    const completed = state.completedRooms.length;

    const percent = Math.min(
        100,
        Math.round(correct / TOTAL_QUESTIONS * 100)
    );

    $("team-display").textContent =
        "TEAM: " + state.teamName;

    $("progress-fill").style.width = percent + "%";

    $("progress-text").textContent =
        correct + " of "+TOTAL_QUESTIONS+" questions completed (" +
        percent + "%)";

    $("question-count").textContent =
        correct + "/"+TOTAL_QUESTIONS;

    $("room-count").textContent =
        completed + "/"+ROOM_TOTAL;

    $("hint-count").textContent =
        geometryHints.count(state);

    $("key-count").textContent =
        completed + " of "+ROOM_TOTAL+" keys collected";

    rooms.forEach(room => {
        const card = $("room-card-" + room.id);
        const status = $("status-" + room.id);
        const button = card.querySelector(".room-button");
        const keySlot = $("key-" + room.id);

        card.hidden=config.practice&&!config.selected.includes(room.id);
        keySlot.hidden=card.hidden;
        const unlocked = isRoomUnlocked(room.id);
        const complete = isRoomComplete(room.id);

        card.classList.toggle("locked", !unlocked);
        card.classList.toggle("completed", complete);

        button.disabled = !unlocked;

        if (complete) {
            status.textContent = "✓ CHAMBER CLEARED";
            button.textContent = "REVISIT CHAMBER";

            keySlot.textContent =
                "🔑 " + state.keys[room.id];

            keySlot.classList.add("collected");

        } else if (unlocked) {
            status.textContent =
                roomQuestionCount(room.id) +
                "/" + room.total + " QUESTIONS SOLVED";

            button.textContent = "ENTER CHAMBER";
            keySlot.textContent = "🔒";
            keySlot.classList.remove("collected");

        } else {
            status.textContent = "LOCKED";
            button.textContent = "🔒 LOCKED";
            keySlot.textContent = "🔒";
            keySlot.classList.remove("collected");
        }
    });

    $("practice-seven").hidden=!config.practice||!config.selected.includes(7);
    $("master-vault").hidden=config.practice;
    $("practice-results").hidden=!config.practice||!state.escaped;
    const vaultUnlocked = preview || rooms.every(
        room => isRoomComplete(room.id)
    );

    $("master-vault").classList.toggle(
        "locked",
        !vaultUnlocked
    );

    $("enter-vault").disabled = !vaultUnlocked;

    $("enter-vault").textContent = vaultUnlocked
        ? "ENTER MASTER VAULT"
        : "🔒 ACCESS DENIED";
}

/* ========================================
   ENTER A CHAMBER
======================================== */

function enterRoom(roomId) {
    if (!state || !isRoomUnlocked(roomId)) return;

    const room = rooms.find(r => r.id === roomId);

    if (!room) return;

    activeRoom = roomId;
    $("room-learning-support").href = "student-resources.html#chamber-" + roomId;

    showScreen("room-screen");

    $("active-room-title").textContent =
        "CHAMBER 0" + room.id + " // " + room.name;

    $("room-progress").textContent =
        room.topic + " | " +
        roomQuestionCount(roomId) +
        "/" + room.total + " questions solved";

    $("challenge-container").hidden = true;

    if(roomId===7&&config.practice){$("question-container").replaceChildren();$("room-progress").textContent=room.topic+" | "+roomQuestionCount(7)+"/10 questions solved";window.openPracticeReactor();return;}
    if (preview) {
        window.renderTeacherQuestions(roomId);
    } else if (typeof window.renderQuestions === "function") {
        window.renderQuestions(roomId);
    } else {
        $("question-container").innerHTML = `
            <div class="panel">
                <h2>Chamber Under Construction</h2>
                <p>The SAT question bank and escape
                challenge will be installed next.</p>
            </div>
        `;
    }

    checkRoomProgress(roomId);
    if (preview) renderTeacherChallengeReference(roomId);
}

/* ========================================
   RECORD CORRECT AND INCORRECT ANSWERS
======================================== */

function recordAnswer(roomId, questionNumber, correct) {
    if (!state || activeRoom !== roomId) return false;

    const room = rooms.find(r => r.id === roomId);

    if (
        !room ||
        !Number.isInteger(questionNumber) ||
        questionNumber < 1 ||
        questionNumber > room.total
    ) {
        return false;
    }

    const key = roomId + "-" + questionNumber;

    if (state.answers[key] === true) return true;

    if (correct === true) {
        state.answers[key] = true;
    } else {
        state.incorrectAttempts++;
    }

    saveProgress();
    checkRoomProgress(roomId);

    return correct === true;
}

/* ========================================
   UNLOCK ESCAPE CHALLENGES
======================================== */

function checkRoomProgress(roomId) {
    const room = rooms.find(r => r.id === roomId);

    if (!room) return;

    const correct = preview ? room.total : roomQuestionCount(roomId);

    $("room-progress").textContent =
        preview ? room.topic + " | TEACHER PREVIEW" : room.topic + " | " +
        correct + "/" + room.total +
        " questions solved";

    if (correct === room.total) {
        $("challenge-container").hidden = false;

        if (typeof window.renderChallenge === "function") {
            if (!preview && state.pending?.[roomId] && !isRoomComplete(roomId)) showApproval(roomId);
            else window.renderChallenge(roomId);
        }
    }
}

/* ========================================
   COMPLETE A ROOM AND COLLECT A KEY
======================================== */

function completeRoom(roomId, secretKey) {
    if (!state || activeRoom !== roomId) return false;

    const room = rooms.find(r => r.id === roomId);

    if (!room) return false;

    if (!preview && roomQuestionCount(roomId) !== room.total) {
        return false;
    }

    if (preview) { showDashboard(); return true; }
    if (!preview && state.approvalRequired !== false && !state.authorized?.[roomId]) {
        (state.pending ||= {})[roomId] = String(secretKey); saveProgress(); showApproval(roomId); return false;
    }
    if (!isRoomComplete(roomId)) {
        state.completedRooms.push(roomId);
        state.keys[roomId] = String(secretKey);
    }

    if(state.pending) delete state.pending[roomId];
    if (!config.practice && !preview && roomId === 3 && !state.day2 && !state.pausedAt) state.pausedAt = Date.now();
    if(config.practice&&assignedRooms.every(r=>isRoomComplete(r.id))&&!state.escaped){state.escaped=true;state.finishedAt=Date.now();saveProgress();showVictory();return true;}
    saveProgress();
    showDashboard();

    return true;
}

/* ========================================
   OPTIONAL HINTS
======================================== */

function useHint(roomId) {
    if (!state || activeRoom !== roomId) return;

    if (!state.hints.includes(roomId)) {
        state.hints.push(roomId);
        saveProgress();
    }
}

/* ========================================
   MASTER VAULT
======================================== */

function renderTeacherChallengeReference(roomId) {
    const host = $(roomId ? "challenge-content" : "final-challenge");
    if (!host) return;
    const old = document.getElementById("teacher-challenge-reference");
    if (old) old.remove();
    if (!preview) return;
    const answers = {1:["B, A, C, A, B, C, A, B, C, A", "Secret key: 27"],2:["9, 10, 73", "Secret key: 41"],3:["10, 5, 18, 8 → JERH", "Secret key: 63"],4:["(2, 2)", "Secret key: 18"],5:["A: SAS; B: HL; C: AAS; D: SSS; E: Not enough; F: ASA", "Secret key: 52"],6:["20, 35, 35", "Secret key: 36"]};
    const panel = document.createElement("details");
    panel.id = "teacher-challenge-reference";
    panel.className = "panel";
    const summary = document.createElement("summary");
    summary.textContent = roomId ? "Reveal Challenge Answers" : "Reveal Vault Combination";
    summary.style.cursor = "pointer";
    summary.style.fontWeight = "bold";
    panel.append(summary);
    for (const line of (roomId ? answers[roomId] : ["27 + 36 = 63; 52 − 41 = 11; 63 + 18 = 81", "Final combination: 631181"])) {
        const item = document.createElement("p"); item.textContent = line; panel.append(item);
    }
    host.before(panel);
    if(roomId) {
        const toolbar = $("question-container");
        const button = document.createElement("button");
        button.type = "button"; button.className = "secondary-button";
        button.textContent = "Reveal Challenge Answers";
        button.id = "teacher-challenge-toolbar-button";
        document.getElementById(button.id)?.remove();
        button.onclick = () => { panel.open = true; panel.scrollIntoView({behavior:"smooth"}); };
        toolbar.insertBefore(button, toolbar.children[1] || null);
    }
}

function enterVault() {
    if (!state||config.practice) return;

    if (!preview && !rooms.every(r => isRoomComplete(r.id))) {
        return;
    }

    if(preview) state.keys = {1:"27",2:"41",3:"63",4:"18",5:"52",6:"36"};
    showScreen("final-screen");

    if (typeof window.renderFinalChallenge === "function") {
        window.renderFinalChallenge();
        if (preview) renderTeacherChallengeReference(null);
    } else {
        $("final-challenge").textContent =
            "The Master Vault challenge will be installed next.";
    }
}

function completeMission() {
    if (!state) return;

    if (!preview && !rooms.every(r => isRoomComplete(r.id))) {
        return;
    }

    state.escaped = true;
    state.finishedAt = Date.now();

    saveProgress();
    showVictory();
}

/* ========================================
   VICTORY AND CERTIFICATE
======================================== */

function showVictory() {
    showScreen("victory-screen");

    const results = $("final-results");
    results.replaceChildren();

    const lines = [
        "Team: " + state.teamName,
        ...(preview?["PREVIEW — NOT A STUDENT CERTIFICATE"]:[]),
        ...(config.teacher?["Teacher: "+config.teacher]:[]),
        ...(config.school?["School: "+config.school]:[]),
        "SAT Questions Solved: " +
            correctQuestionCount() + "/"+TOTAL_QUESTIONS,
        (config.practice?"Chambers Completed: ":"Chambers Escaped: ") +
            state.completedRooms.length + "/"+ROOM_TOTAL,
        "Secret Keys Collected: " +
            Object.keys(state.keys).length + "/"+ROOM_TOTAL,
        "Hints Used: " + geometryHints.count(state),
        "Incorrect Attempts: " +
            state.incorrectAttempts,
        ...performanceLines(),
        config.practice?"PRACTICE STATUS: COMPLETE":"MISSION STATUS: SUCCESS"
    ];

    lines.forEach(line => {
        const paragraph = document.createElement("p");
        paragraph.textContent = line;
        results.appendChild(paragraph);
    });
}

/* ========================================
   BUTTON CONTROLS
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    $("start-mission").addEventListener(
        "click", startMission
    );

    $("resume-mission").addEventListener(
        "click", resumeMission
    );

    $("back-dashboard").addEventListener(
        "click", showDashboard
    );

    $("enter-vault").addEventListener(
        "click", enterVault
    );

    $("print-certificate").addEventListener(
        "click", () => window.print()
    );

    document.querySelectorAll(".room-button")
        .forEach(button => {
            button.addEventListener("click", () => {
                enterRoom(Number(button.dataset.room));
            });
        });

    $("team-name").addEventListener("keydown", event => {
        if (event.key === "Enter") startMission();
    });

    if (state) {
        $("resume-mission").hidden = false;

        $("resume-mission").textContent =
            "RESUME MISSION: " + state.teamName;
    }

    setupPublic();
    setupPractice();
    if (preview) { state = newGame("TEACHER PREVIEW"); showDashboard(); }
    else { showScreen("team-setup"); }
});

function performanceLines(){
 const b=state.batchV2||{}, first=Object.values(b.first||{}), wrong=(b.wrong||0)+(state.coordinateChallenge?.wrong||0);
 const seconds=Math.max(0,Math.floor(((state.finishedAt||state.pausedAt||Date.now())-state.startedAt-(state.pausedMs||0))/1000));
 const fmt=n=>Math.floor(n/60)+"m "+String(n%60).padStart(2,"0")+"s";
 const hintSeconds=geometryHints.seconds(state);
 return ["First-attempt accuracy: "+(first.length?Math.round(100*first.filter(Boolean).length/first.length)+"% ("+first.length+" checked)":"Not recorded"),"Wrong-answer penalty: +"+fmt(wrong*config.penalty),"Hint penalty: +"+fmt(hintSeconds),"Active time: "+fmt(seconds),"Adjusted time: "+fmt(seconds+wrong*config.penalty+hintSeconds)];
}
function showApproval(id){
 const root=$("challenge-content"); root.replaceChildren();
 const title=document.createElement("h3");title.textContent="TEACHER AUTHORIZATION REQUIRED";
 const p=document.createElement("p");p.textContent="Challenge solved. Show your written work to your teacher to release the key.";
 const input=document.createElement("input");input.type="password";input.inputMode="numeric";input.autocomplete="off";input.setAttribute("aria-label","Teacher authorization code");
 const b=document.createElement("button");b.className="primary-button";b.textContent="AUTHORIZE & RELEASE KEY";
 const f=document.createElement("p");f.setAttribute("role","status");
 b.onclick=async()=>{if(!(await verifyPin(input.value))){f.textContent="Authorization denied.";input.value="";return;} (state.authorized||={})[id]=true;completeRoom(id,state.pending[id]);};
 input.onkeydown=e=>{if(e.key==="Enter")b.click();};root.append(title,p,input,b,f);
}
function updateTeacherPanel(){
 const panel=$("teacher-progress");panel.replaceChildren();
 const p=document.createElement("p");p.textContent=performanceLines().join(" | ");panel.append(p);
 if(preview){const t=document.createElement("p");t.textContent="TEACHER PREVIEW — no student data saved";panel.append(t);return;}
 if(!config.practice&&state.pausedAt){const t=document.createElement("h3");t.textContent="DAY 1 COMPLETE — MISSION PAUSED";panel.append(t);const b=document.createElement("button");b.className="primary-button";b.textContent=hasPin?"AUTHORIZE DAY 2":"RESUME DAY 2";b.onclick=async()=>{if(hasPin && !(await verifyPin(prompt("Teacher PIN"))))return;state.pausedMs=(state.pausedMs||0)+Date.now()-state.pausedAt;state.pausedAt=null;state.day2=true;showDashboard();};panel.append(b);}
}
function teacherSettings(){
 if(classroomMode)return;
 const action=prompt("Teacher controls: enter 1 for preview, 2 to toggle approval, 3 to reset mission.");
 if(action==="1")window.open(location.pathname+"?preview=1&v=29","_blank","noopener");
 if(action==="2"){approvalRequired=!(state?state.approvalRequired!==false:approvalRequired);if(state){state.approvalRequired=approvalRequired;saveProgress();}alert("Teacher approval "+(approvalRequired?"required":"disabled"));}
 if(action==="3"&&confirm("Erase this device's saved mission?")){localStorage.removeItem(STORAGE_KEY);location.reload();}
}

function setupPublic(){
 const form=$('classroom-form');
 $('teacher-controls').hidden=classroomMode;
 $('public-access').hidden=classroomMode;
 if(classroomMode){$('teacher-setup').hidden=true;}
 $('teacher-access').onclick=()=>{if(classroomMode)return;$('teacher-setup').hidden=false;$('teacher-setup').scrollIntoView();};
 $('student-access').onclick=()=>{$('teacher-setup').hidden=true;$('team-setup').scrollIntoView();};
 $('preview-access').href=location.pathname+'?preview=1&v=29';
 $('classroom-summary').textContent=(config.teacher?config.teacher+' • ':'')+(config.school?config.school+' • ':'')+(config.days===0?'Self-paced':config.days+' day(s), '+config.minutes+' minutes per day')+' • Approval '+(approvalRequired?'required':'not required');
 form.onsubmit=async e=>{e.preventDefault();if(classroomMode)return;const f=new FormData(form);const practice=f.get('mode')==='practice';const selected=f.getAll('rooms').map(Number);if(practice&&!selected.length){$('link-status').textContent='Select at least one chamber.';return;}const pin=String(f.get('pin')||'');if((f.has('approval')||(!practice&&Number(f.get('days'))===2))&&!/^\d{4}$/.test(pin)){ $('link-status').textContent='Enter a four-digit classroom PIN for approval or the two-day checkpoint.';return;}const c={mode:practice?'practice':'full',rooms:practice?selected:[],id:crypto.randomUUID(),teacher:f.get('teacher'),school:f.get('school'),days:practice?0:Number(f.get('days')),minutes:Number(f.get('minutes')),approval:f.has('approval'),hints:f.has('hints'),hintLimit:Number(f.get('hintLimit')),hintPenalty:Number(f.get('hintPenalty')),bonus:!practice&&f.has('bonus'),penalty:Number(f.get('penalty')),cooldown:Number(f.get('cooldown'))};if(pin){try{c.pinHash=await hashPin(c.id,pin);}catch(e){$('link-status').textContent='PIN verification requires HTTPS. Open the hosted website.';return;}}const u=new URL(location.pathname,location.origin);u.searchParams.set('classroom',JSON.stringify(c));$('classroom-link').value=u.href;$('link-status').textContent='Classroom link ready. Copy it into your learning management system.';};
 $('copy-link').onclick=async()=>{const v=$('classroom-link');if(!v.value)return;try{await navigator.clipboard.writeText(v.value);$('link-status').textContent='Link copied.';}catch(e){v.select();$('link-status').textContent='Press Ctrl+C to copy the selected link.';}};
}

function setupPractice(){
 const form=$('classroom-form'), mode=form.elements.mode, choices=$('practice-choices');
 const sync=()=>{const on=mode.value==='practice';choices.hidden=!on;for(const n of ['days','bonus']){form.elements[n].disabled=on;form.elements[n].closest('label').hidden=on;}};
 mode.onchange=sync;sync();
 if(!config.practice)return;
 $('classroom-summary').textContent='Individual chamber practice • '+assignedRooms.map(r=>r.topic).join(' • ')+' • Approval '+(approvalRequired?'required':'not required');
 document.querySelector('.hero').hidden=true;document.querySelector('.briefing').hidden=true;
 document.querySelectorAll('.day-heading').forEach((e,i)=>{e.hidden=i>0;if(!i)e.textContent='ASSIGNED PRACTICE CHAMBERS';});
 $('visual-track').hidden=true;$('visual-summary').hidden=true;
 $('victory-screen').querySelector('h1').textContent='PRACTICE COMPLETE';$('victory-screen').querySelector('h2').textContent='All assigned chambers completed!';
 $('practice-results').onclick=showVictory;$('practice-back').hidden=false;$('practice-back').onclick=showDashboard;
 $('start-mission').textContent='BEGIN PRACTICE';
}
