
import { loadSidebarData } from "./shared.js";
import { challenges } from "./challenges.js";


const phases = [
    {
        id: 1,
        name: "ROOT",
        title: "SERVER PROTOCOL",
        range: [1, 6],
        color: "green",
        description: "Manipulierte Serverprotokolle und das alte Entwicklerkonto."
    },
    {
        id: 2,
        name: "FISCHER",
        title: "DEVELOPER IDENTITY",
        range: [7, 12],
        color: "red",
        description: "Rekonstruktion der Entwicklerprofile und Identifizierung von DEV_03."
    },
    {
        id: 3,
        name: "OBJECT",
        title: "SERVER ANALYSIS",
        range: [13, 18],
        color: "orange",
        description: "Datenbank, API und Wiederherstellung des OBJECT-Datensatzes."
    },
    {
        id: 4,
        name: "SANTA",
        title: "FINAL RECONSTRUCTION",
        range: [19, 24],
        color: "red",
        description: "Entschlüsselung der letzten Nachricht und Abschluss von Incident 2412."
    }
];

const board = document.getElementById("evidence-board");
const nodes = document.getElementById("board-nodes");
const connections = document.getElementById("board-connections");
const detail = document.getElementById("evidence-detail");

const SVG_NS = "http://www.w3.org/2000/svg";

// --------------------------------------------------
// GELÖSTE FÄLLE ERMITTELN
// --------------------------------------------------
function getSolvedCases() {
    const saved = JSON.parse(localStorage.getItem("solvedCases") || "[]");
    const result = new Set();

    saved.forEach(id => {
        const caseId = Number(id);

        if (Number.isInteger(caseId) && caseId >= 1 && caseId <= 24) {
            result.add(caseId);
        }
    });

    // Zusätzliche Absicherung über einzelne Falleinträge
    for (let i = 1; i <= 24; i++) {
        if (localStorage.getItem(`case-${i}`) === "solved") {
            result.add(i);
        }
    }
    return [...result].sort((a, b) => a - b);
}
// --------------------------------------------------
// PHASE ERMITTELN
// --------------------------------------------------
function getPhase(caseId) {
    return phases.find(phase => caseId >= phase.range[0] && caseId <= phase.range[1]);
}
// --------------------------------------------------
// BEWEISKARTE ERSTELLEN
// -------------------------------------------------
function createEvidenceCard(challenge) {
    const phase = getPhase(challenge.id);

    if (!phase) return null;

    const card = document.createElement("button");

    card.type = "button";
    card.className = `evidence-card ${phase.color}`;
    card.dataset.caseId = challenge.id;

    const number = String(challenge.id).padStart(2, "0");

    const label = document.createElement("span");
    label.className = "evidence-number";
    label.textContent = `EVIDENCE #${number}`;

    const title = document.createElement("h3");
    title.textContent = challenge.title;

    const status = document.createElement("span");
    status.className = "evidence-status";
    status.textContent = "✓ VERIFIED";

    const category = document.createElement("small");
    category.textContent = phase.title;

    card.append(label, title, category, status);

    card.addEventListener("click", () => {
        showEvidence(challenge, phase);

        document.querySelectorAll(".evidence-card").forEach(item => {
            item.classList.remove("selected");
        });
        card.classList.add("selected");
    });
    return card;
}
// --------------------------------------------------
// BEWEISDETAILS ANZEIGEN
// --------------------------------------------------
function showEvidence(challenge, phase) {
    detail.replaceChildren();

    const label = document.createElement("span");
    label.className = "detail-label";
    label.textContent = `CASE ${String(challenge.id).padStart(2, "0")} // ${phase.name}`;

    const title = document.createElement("h3");
    title.textContent = challenge.title;

    const description = document.createElement("p");
    description.className = "detail-description";
    description.textContent = challenge.description;

    const status = document.createElement("span");
    status.className = "detail-confirmed";
    status.textContent = "✓ ANALYSIS CONFIRMED";

    detail.append(label, title, description, status);

    // Wochenabschluss: Codewort anzeigen
    if (challenge.id % 6 === 0) {
        const token = document.createElement("p");
        token.className = "detail-token";

        const tokenValue = localStorage.getItem(`token${challenge.id / 6}`);

        token.textContent = `WEEKLY ACCESS CODE: ${tokenValue || "NO TOKEN REGISTERED"}`;
        detail.appendChild(token);
    }
}
// --------------------------------------------------
// CHRONOLOGISCHE VERBINDUNGEN ZEICHNEN
// --------------------------------------------------
function drawConnections() {
    if (!board || !nodes || !connections) return;
    connections.replaceChildren();

    const boardRect = board.getBoundingClientRect();

    const width = board.clientWidth;
    const height = board.clientHeight;

    connections.setAttribute("width", width);
    connections.setAttribute("height", height);

    connections.setAttribute("viewBox", `0 0 ${width} ${height}`);
    connections.setAttribute("preserveAspectRatio", "none");

    connections.setAttribute("role", "img");
    connections.setAttribute("aria-label", "Chronological connections between discovered evidence.");

    // Alle vorhandenen Beweiskarten ermitteln
    // und ausdrücklich nach Fallnummer sortieren.
    const cards = [...nodes.querySelectorAll(".evidence-card")].sort((a, b) => {
        return Number(a.dataset.caseId) - Number(b.dataset.caseId);
    });

    if (cards.length < 2) return;

    // Verbindung zwischen jeweils zwei zeitlich
    // aufeinanderfolgenden Beweisen herstellen.
    for (let i = 0; i < cards.length - 1; i++) {

        const firstCard = cards[i];
        const secondCard = cards[i + 1];

        const first = firstCard.getBoundingClientRect();
        const second = secondCard.getBoundingClientRect();

        const boardRect = board.getBoundingClientRect();

        // Mittelpunkt der ersten Karte
        const x1 = first.left + first.width / 2 - boardRect.left;
        const y1 = first.top + first.height / 2 - boardRect.top;

        // Mittelpunkt der nächsten Karte
        const x2 = second.left + second.width / 2 - boardRect.left;
        const y2 = second.top + second.height / 2 - boardRect.top;

        const line = document.createElementNS(SVG_NS, "line");

        line.setAttribute("x1", x1);
        line.setAttribute("y1", y1);
        line.setAttribute("x2", x2);
        line.setAttribute("y2", y2);

        line.setAttribute("class", "connection-line chronological-connection");

        // Herkunft und Ziel der Verbindung dokumentieren
        line.dataset.from = firstCard.dataset.caseId;
        line.dataset.to = secondCard.dataset.caseId;

        // Keine Interaktion mit den Beweiskarten blockieren
        line.setAttribute("pointer-events", "none");

        connections.appendChild(line);
    }
}
// --------------------------------------------------
// PINNWAND RENDERN
// --------------------------------------------------
function renderBoard() {

    const solved = getSolvedCases();
    nodes.replaceChildren();
    phases.forEach(phase => {

        const phaseCases = solved.filter(id => id >= phase.range[0] && id <= phase.range[1]);

        if (phaseCases.length === 0) return;

        const heading = document.createElement("div");
        heading.className = `phase-heading ${phase.color}`;

        const title = document.createElement("h3");
        title.textContent = `PHASE 0${phase.id} // ${phase.title}`;

        const progress = document.createElement("span");
        progress.textContent = `${phaseCases.length} / 6 EVIDENCE FOUND`;

        heading.append(title, progress);
        nodes.appendChild(heading);

        phaseCases.forEach(id => {

            const challenge = challenges.find(item => item.id === id);
            if (!challenge) return;
            const card = createEvidenceCard(challenge);

            if (card) {
                nodes.appendChild(card);
            }
        });
    });
    // Noch keine Beweise vorhanden
    if (solved.length === 0) {
        const empty = document.createElement("p");

        empty.className = "board-empty";

        empty.textContent = "NO EVIDENCE FOUND // Solve your first case to begin the investigation.";
        nodes.appendChild(empty);
    }
    // --------------------------------------------------
    // STATISTIK
    // --------------------------------------------------
    const stats = document.getElementById("logbook-stats");

    if (stats) {
        stats.textContent = `${solved.length} von 24 Fällen gelöst`;
    }
    // --------------------------------------------------
    // ERMITTLUNGSPROTOKOLL
    // --------------------------------------------------
    const log = document.getElementById("investigation-log");

    if (log) {
        if (solved.includes(6)) {

            const note = document.createElement("p");
            note.textContent = "► ROOT-Analyse: SUBJEKT C-21 ausgeschlossen";
            log.appendChild(note);
        }
        if (solved.includes(12)) {

            const note = document.createElement("p");
            note.textContent = "► FISCHER-Profil: SUBJEKT B-03 ausgeschlossen";
            log.appendChild(note);
        }

        if (solved.includes(18)) {
            const note = document.createElement("p");
            note.textContent = "► OBJECT-Rekonstruktion: SUBJEKT A-17 ausgeschlossen";
            log.appendChild(note);
        }
    }
    // --------------------------------------------------
    // CODEWÖRTER
    // --------------------------------------------------
    const tokenList = document.getElementById("token-list");

    if (tokenList) {
        tokenList.replaceChildren();
        [1, 2, 3, 4].forEach(number => {
            const token = localStorage.getItem(`token${number}`);

            if (!token) return;
            const entry = document.createElement("p");
            entry.textContent = `TOKEN 0${number}: ${token}`;
            tokenList.appendChild(entry);
        });
    }

    localStorage.setItem("investigationProgress", JSON.stringify(solved));
    // --------------------------------------------------
    // FORTSCHRITT
    // --------------------------------------------------
    const solvedCount = document.getElementById("solved-count");
    if (solvedCount) {
        solvedCount.textContent = `${solved.length} / 24`;
    }
    const evidenceCount = document.getElementById("evidence-count");

    if (evidenceCount) {
        const tokensFound = [1, 2, 3, 4].filter(number => localStorage.getItem(`token${number}`)).length;
        evidenceCount.textContent = `${tokensFound}/4`;
    }
    // Verbindungen erst nach dem Rendern berechnen
    requestAnimationFrame(drawConnections);
}
//-------------------------------------------------
//Button Status
//-------------------------------------------------



// --------------------------------------------------
// AUTOMATISCHE AKTUALISIERUNG
// --------------------------------------------------

// Bei Fenstergrößenänderung
window.addEventListener("resize", () => {
    requestAnimationFrame(drawConnections);
});

// Bei Scrollbewegungen
window.addEventListener("scroll", () => {
    requestAnimationFrame(drawConnections);
}, true);

// Änderungen aus anderen Browser-Tabs
window.addEventListener("storage", renderBoard);

// Größenänderungen der Pinnwand beobachten
if (typeof ResizeObserver !== "undefined") {

    const resizeObserver = new ResizeObserver(() => {
        requestAnimationFrame(drawConnections);
    });

    resizeObserver.observe(board);
    resizeObserver.observe(nodes);
}

//--------------------------------------------------
//BEWEISKETTE
//---------------------------------------------------
function updateInvestigationChain(
    solved
) {

    const chain =
        document.getElementById(
            "investigation-chain"
        );

    if (!chain) {
        return;
    }

    chain.replaceChildren();

    if (
        solved.includes(6)
    ) {

        const item =
            document.createElement(
                "div"
            );

        item.className =
            "chain-entry";

        item.textContent =
            "ROOT-ANALYSE → SUBJEKT C-21 ausgeschlossen";

        chain.appendChild(
            item
        );
    }

    if (
        solved.includes(12)
    ) {

        const item =
            document.createElement(
                "div"
            );

        item.className =
            "chain-entry";

        item.textContent =
            "FISCHER-PROFIL → SUBJEKT B-03 ausgeschlossen";

        chain.appendChild(
            item
        );
    }

    if (
        solved.includes(18)
    ) {

        const item =
            document.createElement(
                "div"
            );

        item.className =
            "chain-entry";

        item.textContent =
            "OBJECT-ANALYSE → SUBJEKT A-17 ausgeschlossen";

        chain.appendChild(
            item
        );
    }

    if (
        solved.includes(24)
    ) {

        const item =
            document.createElement(
                "div"
            );

        item.className =
            "chain-entry";

        item.textContent =
            "LETZTE NACHRICHT → SUBJEKT X bestätigt";

        chain.appendChild(
            item
        );
    }
}

const solved = getSolvedCases();

const investigationProgress = solved.filter(id => id === 6 || id === 12 || id === 18 || id === 24).length;

// --------------------------------------------------
// VERDÄCHTIGENAUSWAHL SPEICHERN
// --------------------------------------------------

document.querySelectorAll(".suspect-card").forEach(card => {

    const buttons = card.querySelectorAll("[data-status]");

    buttons.forEach(button => {

        button.addEventListener("click", () => {
            const status = button.dataset.status;
            card.dataset.status = status;

            localStorage.setItem(card.id, status);
        });
    });
});


function updateSuspectCard(card, status) {

    card.classList.remove("is-active", "is-watch", "is-excluded");
    card.classList.add(`is-${status}`);
}

document.querySelectorAll(".suspect-card").forEach(card => {

    const buttons = card.querySelectorAll("[data-status]");

    buttons.forEach(button => {
        button.addEventListener("click", () => {

            buttons.forEach(btn => {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");
            const status = button.dataset.status;
            localStorage.setItem(card.id, status);

            updateSuspectCard(card, status);
        });
    });

    const savedStatus = localStorage.getItem(card.id);
    if (savedStatus) {
        updateSuspectCard(card, savedStatus);

        const activeButton = card.querySelector(`[data-status="${savedStatus}"]`);

        if (activeButton) {
            activeButton.classList.add("selected");
        }
    }
});

const progressFill = document.getElementById("suspect-progress-fill");
const progressText = document.getElementById("suspect-progress-text");

if (progressFill) {

    const progress = (investigationProgress / 4) * 100;
    progressFill.style.width = `${progress}%`;
}

if (progressText) {

    progressText.textContent = `${investigationProgress} / 4 Hinweise ausgewertet`;
}

// --------------------------------------------------
// INITIALISIERUNG
// --------------------------------------------------
updateInvestigationChain(solved);
renderBoard();

loadSidebarData();
