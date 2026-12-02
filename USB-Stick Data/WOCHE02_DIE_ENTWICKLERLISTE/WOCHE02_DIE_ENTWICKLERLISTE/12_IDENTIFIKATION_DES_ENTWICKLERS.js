// CASEFILE 12 – Identifikation des Entwicklers
// Sage die Ausgabe ZUERST voraus.
// Starten mit:  node aufgabe-12.js  (oder Code in die Browser-Konsole kopieren)

const raw = '[{"name":"Meyer","active":false},{"name":"Fischer","active":true},{"name":"Weber","active":true}]';

const devs = JSON.parse(raw);

const suspect = devs.find(d => d.active);

console.log(suspect.name.toUpperCase());
