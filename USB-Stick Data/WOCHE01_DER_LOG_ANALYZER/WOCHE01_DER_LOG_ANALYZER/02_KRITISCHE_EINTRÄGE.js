// CASEFILE 02 – Kritische Einträge
// Ersetze ___ und starte die Datei.
// Starten mit:  node aufgabe-02.js  (oder Code in die Browser-Konsole kopieren)

function isCritical(level) {
    return level === "ERROR" ___ level === "FATAL";
}

console.log(isCritical("ERROR"), isCritical("FATAL"), isCritical("INFO"));
// Ziel: true true false
