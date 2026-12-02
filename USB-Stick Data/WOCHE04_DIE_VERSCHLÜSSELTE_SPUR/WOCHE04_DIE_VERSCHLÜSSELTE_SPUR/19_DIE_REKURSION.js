// CASEFILE 19 – Die Rekursion
// Sage die Ausgabe ZUERST voraus.
// Starten mit:  node aufgabe-19.js  (oder Code in die Browser-Konsole kopieren)

function f(n) {
    if (n === 0) return "X";
    return "A" + f(n - 1);
}

console.log(f(3));
