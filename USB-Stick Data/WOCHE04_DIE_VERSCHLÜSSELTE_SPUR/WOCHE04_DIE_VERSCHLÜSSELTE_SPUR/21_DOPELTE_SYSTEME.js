// CASEFILE 21 – Doppelte Systeme
// Sage die Ausgabe ZUERST voraus.
// Starten mit:  node aufgabe-21.js  (oder Code in die Browser-Konsole kopieren)

const systems = ["API", "DB", "API", "AUTH", "DB"];

const unique = [...new Set(systems)];

console.log(unique.join(","));
