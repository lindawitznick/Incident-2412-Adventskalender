import { loadSidebarData } from "./shared.js";
import { challenges } from "./challenges.js";

const grid = document.getElementById("cases-grid");

const cases = [
    { id: 1, title: "Das manipulierte Log", unlockDay: 1 },
    { id: 2, title: "Kritische Einträge", unlockDay: 2 },
    { id: 3, title: "Die Filterfunktion", unlockDay: 3 },
    { id: 4, title: "Die Rohdaten", unlockDay: 4 },
    { id: 5, title: "Die Textprüfung", unlockDay: 5 },
    { id: 6, title: "Rekonstruktion des Entwicklerkontos", unlockDay: 6 },
    { id: 7, title: "Das Entwicklerprofil", unlockDay: 7 },
    { id: 8, title: "Zurück ins Textformat", unlockDay: 8 },
    { id: 9, title: "Die Initialen", unlockDay: 9 },
    { id: 10, title: "Das erste Treffer-Prinzip", unlockDay: 10 },
    { id: 11, title: "Die falsche Reihenfolge", unlockDay: 11 },
    { id: 12, title: "Identifikation des Entwicklers", unlockDay: 12 },
    { id: 13, title: "Die Datenbank", unlockDay: 13 },
    { id: 14, title: "Der neueste Eintrag zuerst", unlockDay: 14 },
    { id: 15, title: "Der Systemabsturz", unlockDay: 15 },
    { id: 16, title: "Die API-Anfrage", unlockDay: 16 },
    { id: 17, title: "Der letzte Commit", unlockDay: 17 },
    { id: 18, title: "OBJECT rekonstruiert", unlockDay: 18 },
    { id: 19, title: "Die Rekursion", unlockDay: 19 },
    { id: 20, title: "Das Konto-Objekt", unlockDay: 20 },
    { id: 21, title: "Doppelte Systeme", unlockDay: 21 },
    { id: 22, title: "Die rückwärts gespeicherte Nachricht", unlockDay: 22 },
    { id: 23, title: "Die Caesar-Verschlüsselung", unlockDay: 23 },
    { id: 24, title: "Incident 2412", unlockDay: 24 }
];

const currentDay = 24;

let currentChallenge = null;

const caseCards = {};

cases.forEach(currentCase => {

    const card = document.createElement("div");
    card.classList.add("case-card");
    const unlocked = currentDay >= currentCase.unlockDay;


    card.innerHTML = `
        <h3>CASE ${String(currentCase.id).padStart(2, "0")}</h3>
        <p>${unlocked ? currentCase.title : "🔒 Locked"}</p>
`;

    if (!unlocked) {
        card.classList.add("locked");
    }

    card.addEventListener("click", () => {

        if (!unlocked) {
            return;
        }

        document
            .querySelectorAll(".case-card").forEach(card => {
                card.classList.remove("active");
            });

        card.classList.add("active");

        openCase(currentCase.id);
    });

    grid.appendChild(card);

    caseCards[currentCase.id] = card;

    if (
        localStorage.getItem(`case-${currentCase.id}`) === "solved") {
        card.classList.add("solved");
    }
    updateSolvedCount();

});

let skipTyping = false;
document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        skipTyping = true;
    }
});

async function typeText(element, text, speed = 15) {

    skipTyping = false;
    element.textContent = "";

    for (const char of text) {

        if (skipTyping) {
            element.textContent = text;
            element.scrollTop = element.scrollHeight;
            return;
        }

        element.textContent += char;
        element.scrollTop = element.scrollHeight;

        await new Promise(resolve =>
            setTimeout(resolve, speed)
        );
    }
}

function scrollTerminalToBottom() {
    const output = document.getElementById("terminal-output");
    output.scrollTop = output.scrollHeight;
}

async function openCase(id) {
    const challenge = challenges.find(c => c.id === id);

    if (!challenge) {
        return;
    }

    currentChallenge = challenge;

    const output = document.getElementById("terminal-output");
    const text = `C:\\NORTHPOLE\\FORENSICS>

Verbindung hergestellt...
Authentifizierung erfolgreich...
Lade Ermittlungsakte...
[CASE ${id}] ${challenge.title}
${challenge.description}

${challenge.task}

Bitte Antwort eingeben...`;

    await typeText(output, text, 20);
    document.getElementById("answer-input").focus();
}



let attempts = 0;

document.getElementById("submit-answer").addEventListener("click", () => {

    if (!currentChallenge) {
        return;
    }

    const input = document.getElementById("answer-input");
    const answer = input.value.trim();
    const output = document.getElementById("terminal-output");

    if (answer.toLowerCase() === currentChallenge.answer.toLowerCase()) {

        attempts = 0;
        caseCards[currentChallenge.id].classList.add("solved");

        localStorage.setItem(`case-${currentChallenge.id}`, "solved");

        //------NEU-------------------
        let solvedCases = JSON.parse(localStorage.getItem("solvedCases")) || [];

        if (!solvedCases.includes(currentChallenge.id)) {

            solvedCases.push(currentChallenge.id);

            localStorage.setItem(
                "solvedCases",
                JSON.stringify(solvedCases)
            );
        }



        //--------NEU ENDE-------


        updateSolvedCount();

        if (currentChallenge.id === 6) {
            localStorage.setItem("token1", "OLD_DEV_ACCOUNT_ROOT");
            output.textContent +=
                `[SUCCESS]

Security Score bestätigt.
Das alte Entwicklerkonto ist identifiziert.

AUTHORIZATION TOKEN:

>>OLD_DEV_ACCOUNT_ROOT

Melden Sie diesen Token dem Fallleiter.
`;
scrollTerminalToBottom();

        } else if (currentChallenge.id === 12) {
            localStorage.setItem("token2", "DEV_03_FISCHER");
            output.textContent +=
                `[SUCCESS]
Identität rekonstruiert.
Backupdaten erfolgreich analysiert.

DEVELOPER ID:

>>DEV_03_FISCHER

Zusätzlicher Hinweis gefunden:
>>OBJECT

Die Herkunft dieses Begriffs ist derzeit unbekannt.

Melden Sie DEV_03_FISCHER dem Fallleiter..`;
scrollTerminalToBottom();

        } else if (currentChallenge.id === 18) {
            localStorage.setItem("token3", "OBJECT_RESTORED");
            output.textContent +=
                `[SUCCESS]

OBJECT erfolgreich rekonstruiert.
Das Programm läuft auf mehreren Systemen gleichzeitig.

FORENSIC TOKEN:

>>OBJECT_RESTORED

Melden Sie diesen Token dem Fallleiter.`;
scrollTerminalToBottom();
        } else if (currentChallenge.id === 24) {
            output.textContent +=

                `[INCIDENT CLOSED]

Alle Beweisstücke erfolgreich rekonstruiert.
Die letzte Nachricht des Angreifers wurde entschlüsselt.

FINAL ACCESS CODE ACCEPTED.

>>LOCATION UNLOCKED.

MISSION COMPLETE.`;
scrollTerminalToBottom();
        } else {

            output.textContent += `

[SUCCESS]

Antwort korrekt.

Erkenntnis gespeichert.
`;
scrollTerminalToBottom();

        }
    } else {

        attempts++;
        output.textContent += `

[ERROR]

Falsche Antwort.
`;
scrollTerminalToBottom();
        if (attempts === 2) {
            output.textContent += `

[HINT]

${currentChallenge.hint}
`;
        }
        if (attempts === 3) {
            output.textContent += `

[WARNING]

Weitere Analyse erforderlich.
Überprüfen Sie die Ermittlungsakte erneut.
`;
        }

        if (attempts >= 4) {
            output.textContent += `

[FORENSIC ASSIST]
${currentChallenge.hint}
`;
        }
    }

});



function updateCountdown() {

    const now = new Date();
    const nextUnlock = new Date();
    nextUnlock.setHours(24, 0, 0, 0);

    const diff = nextUnlock - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    const countdown = document.getElementById("countdown");

    if (countdown) {

        countdown.textContent = `${hours}h ${minutes}m ${seconds}s`;

    }

}

updateCountdown();
setInterval(updateCountdown, 1000);

const resizer = document.getElementById("terminal-resizer");

const app = document.querySelector(".app");
let isResizing = false;

resizer.addEventListener("mousedown", () => {
    isResizing = true;
});

document.addEventListener("mouseup", () => {
    isResizing = false;
});

document.addEventListener("mousemove", (event) => {

    if (!isResizing) {
        return;
    }

    const headerHeight = 70;
    const resizerHeight = 6;

    let terminalHeight =
        window.innerHeight - event.clientY;

    const minTerminal = 220;
    const maxTerminal =
        window.innerHeight - 350;

    terminalHeight =
        Math.max(minTerminal,
            Math.min(maxTerminal,
                terminalHeight));

    const contentHeight =
        window.innerHeight
        - headerHeight
        - resizerHeight
        - terminalHeight;

    app.style.gridTemplateRows =
        `
        ${headerHeight}px
        ${contentHeight}px
        ${resizerHeight}px
        ${terminalHeight}px
        `;

    input.value = "";
    input.focus();
});

function updateSolvedCount() {
    const solvedCases = document.querySelectorAll(".case-card.solved").length;
    document.getElementById("solved-count").textContent = `${solvedCases} / 24`;
}



loadSidebarData();
scrollTerminalToBottom();