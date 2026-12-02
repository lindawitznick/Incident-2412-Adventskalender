// CASEFILE 18 – OBJECT rekonstruiert
// Sage die Ausgabe ZUERST voraus.
// Starten mit:  node aufgabe-18.js  (oder Code in die Browser-Konsole kopieren)

function decode(code) {
    switch (code) {
        case 503: return "OB";
        case 404: return "JE";
        case 200: return "CT";
        default:  throw new Error("unbekannt");
    }
}

const responses = [503, 404, 200, 500];
let word = "";

for (const c of responses) {
    try {
        word += decode(c);
    } catch (e) {
        continue;
    }
}

console.log(word);
