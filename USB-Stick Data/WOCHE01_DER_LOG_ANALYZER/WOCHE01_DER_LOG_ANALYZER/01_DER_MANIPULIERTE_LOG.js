// CASEFILE 01 – Der manipulierte Vergleich
// Starte die Datei. Warum gibt der erste Aufruf true aus? Behebe den Fehler.
// Starten mit:  node aufgabe-01.js  (oder Code in die Browser-Konsole kopieren)

function isError(level) {
    if (level === "ERROR") {
        return true;
    }
    return false;
}

console.log(isError("INFO"));   // soll false ausgeben
console.log(isError("ERROR"));  // soll true ausgeben
