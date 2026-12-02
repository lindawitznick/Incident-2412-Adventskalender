import { loadSidebarData } from "./shared.js";

let decoderAttempts = Number(localStorage.getItem("decoderAttempts")) || 0;

const evidence = JSON.parse(localStorage.getItem("evidence")) || [];
const correctEvidence =

    evidence[0] === "7" &&
    evidence[1] === "6" &&
    evidence[2] === "3" &&
    evidence[3] === "2";

if (!correctEvidence) {

    window.location.href =
        "cases.html";
}


// ----T9 TASTEN

const t9 = {
    1: ["1"],
    2: ["2", "A", "B", "C"],
    3: ["3", "D", "E", "F"],
    4: ["4", "G", "H", "I"],
    5: ["5", "J", "K", "L"],
    6: ["6", "M", "N", "O"],
    7: ["7", "P", "Q", "R", "S"],
    8: ["8", "T", "U", "V"],
    9: ["9", "W", "X", "Y", "Z"],
    0: ["0"]
};

const display = document.getElementById("t9-display");

let currentKey = null;
let currentIndex = 0;
let word = "";
let timeout = null;

function commitLetter() {

    if (!currentKey) {
        return;
    }

    word += t9[currentKey][currentIndex];

    display.textContent = word;

    currentKey = null;
    currentIndex = 0;
}

document.querySelectorAll(".t9-key").forEach(button => {

    button.addEventListener("click", () => {

        const key = button.dataset.key;

        if (!t9[key]) {
            return;
        }

        if (key === currentKey) {
            currentIndex++;
            if (currentIndex >= t9[key].length) {
                currentIndex = 0;
            }

        } else {
            commitLetter();
            currentKey = key;
            currentIndex = 0;
        }

        const preview = t9[currentKey][currentIndex];
        display.textContent = word + "[" + preview + "]";

        clearTimeout(timeout);
        timeout = setTimeout(commitLetter, 1000);
    });

});

document.getElementById("delete-key").addEventListener("click", () => {

    clearTimeout(timeout);

    if (currentKey) {
        currentKey = null;
        currentIndex = 0;
        display.textContent = word;

    } else {
        word = word.slice(0, -1);
        display.textContent = word;
    }
});



const ergebnisModal = document.getElementById("ergebnis-modal");
const ergebnisText = document.getElementById("ergebnis-text");

document.getElementById("check-word").addEventListener("click", () => {

    commitLetter();

    if (word.toUpperCase() === "SOFA") {
        let suspectResult = "";
        const released = JSON.parse(localStorage.getItem("releasedSuspects") || "{}");

        const c21Released = released["C-21"] === true;

        if (c21Released) {
            localStorage.setItem("investigationSuccess", "false");
            suspectResult = `
            <div class="final-report">
        <h3>ERMITTLUNGSFEHLER</h3>
        <p>SUBJEKT C-21 wurde freigelassen.</p>
        <p>Die spätere Rekonstruktion bestätigt jedoch die Verantwortlichkeit</p>
        <p><b>ALIAS: SANTA</b></p>
        </div>`;
        }

        else {
            localStorage.setItem("investigationSuccess", "true");
            suspectResult = `
            <div class="final-report">
        <h3>ERMITTLUNG ERFOLGREICH</h3>
        <p>SUBJEKT C-21 blieb bis zum Ende in Gewahrsam.</p>
        <p>Die Auswertung aller Beweise bestätigt die Verantwortlichkeit.</p>
        <p><b>ALIAS: SANTA</b></p>
        </div>`;
        }

        localStorage.setItem("incidentSolved", "true");
        localStorage.removeItem("decoderAttempts");

        ergebnisText.innerHTML = `
        <div class="final-report">
        <h2>INCIDENT 2412 GELÖST</h2>
        <div class="result-box">${suspectResult}</div>
        <hr>
        <h3>ABSCHLUSSBERICHT</h3>
        <p>Die Analyse bestätigt, dass CHRISTMAS.exe nicht als klassischer Angriff entwickelt wurde</p>
        <p>Das Programm diente dazu, falsche Spuren zu erzeugen und die eigentliche Identität von <strong>SANTA</strong> zu verschleiern</p>
        <p>Die letzte Nachricht konnte erfolgreich rekonstruiert werden.</p>
        <div class="final-label">
        <span class="final-message">LETZTE NACHRICHT REKONSTRUIERT</span>
        <h1>UNTER DEM SOFA</h1>

        <p>Der Fundort konnte erfolgreich entschlüsselt werden</p>                
        </div>
        </div>`;

    } else {
        decoderAttempts++;
        localStorage.setItem("decoderAttempts", decoderAttempts);
        const remaining = 3 - decoderAttempts;

        if (decoderAttempts >= 3) {

            localStorage.removeItem("decoderUnlocked");
            localStorage.removeItem("decoderAttempts");

            ergebnisText.innerHTML = `
            <div class"final-report">
            <h2>ZUGRIFF GESPERRT</h2>
        <p>Zu viele Fehlversuche.</p>
        <p>Der Decoder wurde deaktiviert.</p>
        <p>Kehren Sie zur Fallakte zurück.</p>
        </div>`;

            ergebnisModal.classList.remove("hidden");
            return;
        }

        ergebnisText.innerHTML = `
        <div class="final-report">
        <h2>ENTSCHLÜSSELUNG FEHLGESCHLAGEN</h2>
        
        <p> Das Wort wurde nicht erkannt</p>
        
        <p>Aktuelle Eingabe:
        <strong>${word}</strong></p>
        
        <p>Überprüfen Sie erneut die Beweisstücke</p>
        
        <h2><strong>${remaining}</strong>Versuche übrig</h2>
        
        <p>Selbstzerstörungscountdown läuft:  0:10</p>
        </div>`

    }
    ergebnisModal.classList.remove("hidden");

});

//schließen

document.getElementById("close-ergebnis").addEventListener("click", () => {
    ergebnisModal.classList.add("hidden");

});


const savedInvestigator = localStorage.getItem("investigator");

if (savedInvestigator && document.getElementById("investigator-name")) {

    document.getElementById("investigator-name").textContent = savedInvestigator;
}


loadSidebarData();