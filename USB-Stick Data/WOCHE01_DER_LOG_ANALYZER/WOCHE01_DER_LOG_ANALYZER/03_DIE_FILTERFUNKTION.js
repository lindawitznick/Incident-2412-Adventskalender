// CASEFILE 03 – Die Filterfunktion
// Ersetze ___ und starte die Datei.
// Starten mit:  node aufgabe-03.js  (oder Code in die Browser-Konsole kopieren)

function isCritical(level) {
    return level === "ERROR" || level === "FATAL";
}

const logs = ["INFO", "ERROR", "INFO", "FATAL", "WARNING"];

const critical = logs.___(isCritical);

console.log(critical);
// Ziel: [ 'ERROR', 'FATAL' ]
