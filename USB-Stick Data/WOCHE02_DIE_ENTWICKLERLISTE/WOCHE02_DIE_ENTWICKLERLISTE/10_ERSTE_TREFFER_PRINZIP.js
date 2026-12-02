// CASEFILE 10 – Das erste Treffer-Prinzip
// Ersetze ___ und starte die Datei.
// Starten mit:  node aufgabe-10.js  (oder Code in die Browser-Konsole kopieren)

const devs = [
    { name: "Meyer",   active: false },
    { name: "Fischer", active: true  },
    { name: "Weber",   active: true  }
];

const result = devs.___(d => d.active);

console.log(result);
// Ziel: ein einzelnes Objekt, kein Array
