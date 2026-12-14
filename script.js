
"use strict";

/* ========================================
   STARK MATH LAB
   ESCAPE THE VAULT - GAME ENGINE
======================================== */

const STORAGE_KEY = "starkGeometryEscapeV1";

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

const TOTAL_QUESTIONS = 54;

let activeRoom = null;
let state = loadProgress();

const $ = id => document.getElementById(id);

/* ========================================
   CREATE AND SAVE GAME STATE
======================================== */

function newGame(teamName) {
    return {
        teamName: teamName,
        answers: {},
        completedRooms: [],
        keys: {},
        hints: [],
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

        return data;
    } catch (error) {
        return null;
    }
}

function saveProgress() {
    if (!state) return;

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

    document.querySelector(".hero").hidden =
        !introVisible;

    document.querySelector(".briefing").hidden =
        !introVisible;

    window.scrollTo(0, 0);
}

function showDashboard() {
    activeRoom = null;
    showScreen("dashboard");
    updateDashboard();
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
    return roomId === 1 ||
        state.completedRooms.includes(roomId - 1);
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
        correct + " of 54 questions completed (" +
        percent + "%)";

    $("question-count").textContent =
        correct + "/54";

    $("room-count").textContent =
        completed + "/6";

    $("hint-count").textContent =
        state.hints.length;

    $("key-count").textContent =
        completed + " of 6 keys collected";

    rooms.forEach(room => {
        const card = $("room-card-" + room.id);
        const status = $("status-" + room.id);
        const button = card.querySelector(".room-button");
        const keySlot = $("key-" + room.id);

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

    const vaultUnlocked = rooms.every(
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

    showScreen("room-screen");

    $("active-room-title").textContent =
        "CHAMBER 0" + room.id + " // " + room.name;

    $("room-progress").textContent =
        room.topic + " | " +
        roomQuestionCount(roomId) +
        "/" + room.total + " questions solved";

    $("challenge-container").hidden = true;

    if (typeof window.renderQuestions === "function") {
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

    const correct = roomQuestionCount(roomId);

    $("room-progress").textContent =
        room.topic + " | " +
        correct + "/" + room.total +
        " questions solved";

    if (correct === room.total) {
        $("challenge-container").hidden = false;

        if (typeof window.renderChallenge === "function") {
            window.renderChallenge(roomId);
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

    if (roomQuestionCount(roomId) !== room.total) {
        return false;
    }

    if (!isRoomComplete(roomId)) {
        state.completedRooms.push(roomId);
        state.keys[roomId] = String(secretKey);
    }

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

function enterVault() {
    if (!state) return;

    if (!rooms.every(r => isRoomComplete(r.id))) {
        return;
    }

    showScreen("final-screen");

    if (typeof window.renderFinalChallenge === "function") {
        window.renderFinalChallenge();
    } else {
        $("final-challenge").textContent =
            "The Master Vault challenge will be installed next.";
    }
}

function completeMission() {
    if (!state) return;

    if (!rooms.every(r => isRoomComplete(r.id))) {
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
        "SAT Questions Solved: " +
            correctQuestionCount() + "/54",
        "Chambers Escaped: " +
            state.completedRooms.length + "/6",
        "Secret Keys Collected: " +
            Object.keys(state.keys).length + "/6",
        "Hints Used: " + state.hints.length,
        "Incorrect Attempts: " +
            state.incorrectAttempts,
        "MISSION STATUS: SUCCESS"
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

    showScreen("team-setup");
});
