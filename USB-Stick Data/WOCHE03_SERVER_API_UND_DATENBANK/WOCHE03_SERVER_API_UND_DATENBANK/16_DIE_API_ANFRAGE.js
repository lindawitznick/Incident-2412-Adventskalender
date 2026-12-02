// CASEFILE 16 – Die API-Anfrage
// Ersetze ___ und starte die Datei. Lass es auch einmal ohne Lösung laufen und lies die Fehlermeldung.
// Starten mit:  node aufgabe-16.js  (oder Code in die Browser-Konsole kopieren)

// Simulierter Server (der echte Server existiert nur in der Story).
globalThis.fetch = () => Promise.resolve({
    json: () => Promise.resolve({ status: "offline" })
});

async function loadStatus() {
    const response = ___ fetch("https://intern.example/status");
    return response.json();
}

loadStatus().then(data => console.log(data));
// Ziel: { status: 'offline' }
