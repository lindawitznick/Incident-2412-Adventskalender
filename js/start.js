//-------STARTSEITE
// Zeilen des Boot-Protokolls: text = Inhalt, cls = Farbe, wait = Pause danach (ms)
import { loadSidebarData } from "./shared.js";

const lines = [
    { text: "> verbinde mit northpole-systems ... ", end: "OK", endCls: "ok", wait: 350 },
    { text: "> lade sicherheitslog ... ", end: "OK", endCls: "ok", wait: 350 },
    { text: "> prüfe laufende prozesse ... ", end: "OK", endCls: "ok", wait: 500 },
    { text: "", wait: 200 },
    { text: "WARNUNG: unbekanntes Programm gefunden", cls: "warn", wait: 500 },
    { text: "prozess     CHRISTMAS.exe", cls: "", wait: 150 },
    { text: "vorfall-id  2412", cls: "", wait: 150 },
    { text: "konto       root (seit Jahren stillgelegt)", cls: "", wait: 500 },
    { text: "", wait: 200 },
    { text: "Ermittler zugeteilt. Fall 1 wartet.", cls: "dim", wait: 0 }
];

const log = document.getElementById("log");
const terminal = document.getElementById("terminal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let skipped = false;
const sleep = ms => new Promise(r => setTimeout(r, ms));

function renderLine(line) {
    const div = document.createElement("div");
    if (line.cls) div.className = line.cls;
    div.textContent = line.text;
    if (line.end) {
        const span = document.createElement("span");
        span.className = line.endCls;
        span.textContent = line.end;
        div.appendChild(span);
    }
    return div;
}

function showAll() {
    log.textContent = "";
    lines.forEach(line => log.appendChild(renderLine(line)));
}

async function boot() {
    if (reduceMotion) { showAll(); return; }

    for (const line of lines) {
        if (skipped) return;

        const div = document.createElement("div");
        if (line.cls) div.className = line.cls;
        const textNode = document.createTextNode("");
        div.appendChild(textNode);
        div.classList.add("cursor");
        log.appendChild(div);

        for (const ch of line.text) {
            if (skipped) return;
            textNode.data += ch;
            await sleep(ch === " " ? 8 : 18);
        }

        if (line.end) {
            await sleep(200);
            if (skipped) return;
            const span = document.createElement("span");
            span.className = line.endCls;
            span.textContent = line.end;
            div.appendChild(span);
        }

        div.classList.remove("cursor");
        await sleep(line.wait);
    }
    // Cursor am Ende der letzten Zeile stehen lassen
    if (log.lastElementChild) log.lastElementChild.classList.add("cursor");
}

function skip() {
    if (skipped) return;
    skipped = true;
    showAll();
}

terminal.addEventListener("click", skip);

boot();

document.getElementById("fall-btn").addEventListener("click", () => {
    window.location.href = "cases.html";

});

document.getElementById("start-btn").addEventListener("click", () => {
    window.location.href = "index.html";

});

document.getElementById("final-btn").addEventListener("click", () => {
    window.location.href = "passwort.html";

});

document.getElementById("terminal-output").textContent = `> verbinde mit northpole-systems ... OK
> lade sicherheitslog ... OK
> prüfe laufende prozesse ... OK
WARNUNG:
Unbekanntes Programm erkannt
Prozess: CHRISTMAS.exe
Incident-ID: 2412
Konto: root
Status: reaktiviert
Ermittler zugeteilt.
Öffnen Sie die Fallakte, um
mit der Untersuchung zu beginnen.
`;

const savedInvestigator = localStorage.getItem("investigator");

if (savedInvestigator && document.getElementById("investigator-name")) {

    document.getElementById("investigator-name").textContent = savedInvestigator;
}

loadSidebarData();

