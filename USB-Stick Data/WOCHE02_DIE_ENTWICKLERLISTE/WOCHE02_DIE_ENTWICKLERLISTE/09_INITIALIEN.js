// CASEFILE 09 – Die Initialen
// Sage die Ausgabe ZUERST voraus.
// Starten mit:  node aufgabe-09.js  (oder Code in die Browser-Konsole kopieren)

const devs = [
    { name: "Meyer",   active: false },
    { name: "Fischer", active: true  },
    { name: "Weber",   active: true  }
];

console.log(devs.map(d => d.name.charAt(0)).join(""));
