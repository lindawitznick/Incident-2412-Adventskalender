// CASEFILE 06 – Rekonstruktion des Entwicklerkontos
// Sage die Ausgabe ZUERST voraus. Danach starte die Datei zur Kontrolle.
// Starten mit:  node aufgabe-06.js  (oder Code in die Browser-Konsole kopieren)

const line = "2412|root|ERROR|login failed";

const [id, user, level, message] = line.split("|");

if (level === "ERROR" || level === "FATAL") {
    console.log(user.toUpperCase());
}
