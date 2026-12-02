// CASEFILE 22 – Die rückwärts gespeicherte Nachricht
// Sage die Ausgabe ZUERST voraus.
// Starten mit:  node aufgabe-22.js  (oder Code in die Browser-Konsole kopieren)

const letters = ["a", "b", "c"];

const result = letters.reduce((acc, ch) => ch + acc, "");

console.log(result);
