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
        localStorage.setItem("incidentSolved", "true");
        localStorage.removeItem("decoderAttempts");

        const suspect = localStorage.getItem("selectedSuspect");
        let suspectResult = "";
        if (suspect === "X") {
              suspectResult =`  <p>
            Hauptverdächtiger korrekt identifiziert.
        </p>

        <p>
            SUBJEKT X wurde erfolgreich
            rekonstruiert.
        </p>`

        } else {
           suspectResult = `
        <p>
            Hauptverdächtiger falsch identifiziert.
        </p>

        <p>
            Ihre Auswahl:
            <strong>${suspect || "KEINE"}</strong>
        </p>

        <p>
            Tatsächlicher Verantwortlicher:
            <strong>SUBJEKT X</strong>
        </p>`
        }

        ergebnisText.innerHTML = `
        <h2>INCIDENT 2412 GELÖST</h2>
        ${suspectResult}
        <p>CHRISTMAS.exe war kein Angriff</p>
        <p>Das Geschenk befindet sich:</p>
        
        <h1>UNTER DEM SOFA</h1>
        <br>`;


    } else {
        decoderAttempts++;
        localStorage.setItem("decoderAttempts", decoderAttempts);
        const remaining = 3 - decoderAttempts;

        if (decoderAttempts >= 3) {

            localStorage.removeItem("decoderUnlocked");
            localStorage.removeItem("decoderAttempts");

            ergebnisText.innerHTML = `<h2>ZUGRIFF GESPERRT</h2>
        <p>
            Zu viele Fehlversuche.</p>
        <p>
            Der Decoder wurde deaktiviert.
        </p>
        <p>
            Kehren Sie zur Fallakte zurück.
        </p>`;

            ergebnisModal.classList.remove("hidden");
            return;
        }

        ergebnisText.innerHTML = `
        <h2>ENTSCHLÜSSELUNG FEHLGESCHLAGEN</h2>
        
        <p> Das Wort wurde nicht erkannt</p>
        
        <p>Aktuelle Eingabe:
        <strong>${word}</strong></p>
        
        <p>Überprüfen Sie erneut die Beweisstücke</p>
        
        <h2>
        <strong>${remaining}</strong>
        Versuche übrig</h2>
        
        <p>Selbstzerstörungscountdown läuft:  0:10</p>`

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