// CASEFILE 23 – Die Caesar-Verschlüsselung
// Sage die Ausgabe ZUERST voraus.
// Starten mit:  node aufgabe-23.js  (oder Code in die Browser-Konsole kopieren)

function shift(text, n) {
    return [...text]
        .map(ch => String.fromCharCode(ch.charCodeAt(0) + n))
        .join("");
}

console.log(shift("IFMMP", -1));
