// CASEFILE 24 – Incident 2412
// Sage die Ausgabe ZUERST voraus.
// Starten mit:  node aufgabe-24.js  (oder Code in die Browser-Konsole kopieren)

function shift(text, n) {
    return [...text]
        .map(ch => String.fromCharCode(ch.charCodeAt(0) + n))
        .join("");
}

const fragments = ["TBO", "UB", "TBO"];

const unique = [...new Set(fragments)];

const joined = unique.join("");

console.log(shift(joined, -1));
