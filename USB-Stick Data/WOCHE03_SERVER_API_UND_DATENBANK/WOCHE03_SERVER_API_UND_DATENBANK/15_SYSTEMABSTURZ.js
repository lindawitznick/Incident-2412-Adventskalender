// CASEFILE 15 – Der Systemabsturz
// Sage die Ausgabe ZUERST voraus.
// Starten mit:  node aufgabe-15.js  (oder Code in die Browser-Konsole kopieren)

try {
    JSON.parse("{kaputt}");
    console.log("A");
} catch (e) {
    console.log("B");
} finally {
    console.log("C");
}
