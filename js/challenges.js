// CHRISTMAS.exe – Incident 2412
// 4 Wochen x 6 Aufgaben. Aufgabe 6 jeder Woche liefert das Codewort für den Umschlag.
// Codewörter: Woche 1 = ROOT | Woche 2 = FISCHER | Woche 3 = OBJECT | Woche 4 = SANTA
// Antworten bitte beim Prüfen mit trim() und toLowerCase() vergleichen.

export const challenges = [

//-------------------------------------------
// WOCHE 1 – Der Log-Analyzer (Codewort: ROOT)
//-------------------------------------------
{
    id: 1,
    title: "Der manipulierte Log",
    difficulty: "Easy",
    description: `[CASEFILE 01]
DATEI GEFUNDEN:
>>log_analyzer.js
==================================

function isError(level) {
    if (level = "ERROR") {
        return true;
    }
    return false;
}

==================================

Das Analysewerkzeug meldet jeden Logeintrag als Fehler.

Jemand hat den Vergleich manipuliert.
`,

    task: `
AUFGABE:
>>Mit welchem Operator muss der Vergleich korrigiert werden?
>>(strenger Vergleich auf Wert UND Typ)`,

    answer: "===",

    hint: `
Ein einzelnes = weist zu.
Gesucht ist der strenge Vergleich.
`
},

{
    id: 2,
    title: "Kritische Einträge",
    difficulty: "Easy",
    description: `[CASEFILE 02]
DATEI GEFUNDEN:
>>log_analyzer.js (Fortsetzung)
==================================

function isCritical(level) {
    return level === "ERROR" ___ level === "FATAL";
}

==================================

Als kritisch gilt ein Eintrag, wenn mindestens EINE der beiden
Bedingungen zutrifft.

Der Operator zwischen den Bedingungen wurde gelöscht.
`,

    task: `
AUFGABE:
>>Welcher Operator gehört an die Stelle von ___ ?`,

    answer: "||",

    hint: `
Logisches ODER.
`
},

{
    id: 3,
    title: "Die Filterfunktion",
    difficulty: "Easy",
    description: `[CASEFILE 03]
DATEI GEFUNDEN:
>>log_analyzer.js (Fortsetzung)
==================================

const logs = ["INFO", "ERROR", "INFO", "FATAL", "WARNING"];

const critical = logs.___(isCritical);

==================================

Aus dem Array logs soll ein NEUES Array entstehen, das nur noch
die kritischen Einträge enthält.

Dazu wird die Funktion isCritical aus dem letzten Fund verwendet.
`,

    task: `
AUFGABE:
>>Welche Array-Methode fehlt?`,

    answer: "filter",

    hint: `
Die Methode behält nur die Elemente,
für die die Funktion true liefert.
`
},

{
    id: 4,
    title: "Die Rohdaten",
    difficulty: "Easy",
    description: `[CASEFILE 04]
DATEI GEFUNDEN:
>>raw_entry.txt
==================================

const line = "2412|root|ERROR|login failed";

const parts = line.___("|");

==================================

Ein einzelner Logeintrag liegt als langer String vor.
Die Felder sind durch | getrennt.

Der String soll in ein Array aus einzelnen Feldern zerlegt werden.
`,

    task: `
AUFGABE:
>>Welche String-Methode fehlt?`,

    answer: "split",

    hint: `
Das Gegenstück dazu ist join().
`
},

{
    id: 5,
    title: "Die Textprüfung",
    difficulty: "Medium",
    description: `[CASEFILE 05]
DATEI GEFUNDEN:
>>message_check.js
==================================

const msg = "login failed";

console.log(msg.includes("failed") && msg.startsWith("login"));

==================================

Der Analyzer prüft die Fehlermeldung auf bestimmte Schlüsselwörter.

Bevor der Code ausgeführt wird, soll die Ausgabe vorhergesagt werden.
`,

    task: `
AUFGABE:
>>Was gibt der Code in der Konsole aus?`,

    answer: "true",

    hint: `
Beide Bedingungen müssen zutreffen.
Prüfe jede einzeln.
`
},

{
    id: 6,
    title: "Rekonstruktion des Entwicklerkontos",
    difficulty: "Medium",
    description: `[CASEFILE 06]
>>WOCHENABSCHLUSS

Die forensische Analyse konnte den kompletten Analyzer
wiederherstellen. Er benutzt alle bisherigen Fundstücke:

==================================
const line = "2412|root|ERROR|login failed";
const [id, user, level, message] = line.split("|");
if (level === "ERROR" || level === "FATAL") {
    console.log(user.toUpperCase());
}
==================================

Das Programm gibt den Namen des Kontos aus, das den kritischen
Eintrag verursacht hat.

Dieses Wort ist das CODEWORT für Umschlag 1.
`,

    task: `
AUFGABE:
>>Was gibt das Programm in der Konsole aus?`,

    answer: "ROOT",
    hint: `
Wird die if-Bedingung erfüllt?
Danach: was bewirkt toUpperCase()?
`
},

//-------------------------------------------
// WOCHE 2 – Die Entwicklerliste (Codewort: FISCHER)
//-------------------------------------------
{
    id: 7,
    title: "Das Entwicklerprofil",
    difficulty: "Easy",
    description: `[CASEFILE 07]
DATEI GEFUNDEN:
>>dev_profile.js
==================================

const dev = JSON.parse('{"name":"Meyer","active":true}');

console.log(typeof dev.active);

==================================

Das Profil eines ehemaligen Entwicklers liegt als JSON-Text vor.

Mit JSON.parse wird daraus ein echtes Objekt.
`,

    task: `
AUFGABE:
>>Was gibt der Code in der Konsole aus?`,

    answer: "boolean",

    hint: `
JSON kennt true und false ohne Anführungszeichen.
`
},

{
    id: 8,
    title: "Zurück ins Textformat",
    difficulty: "Easy",
    description: `[CASEFILE 08]
DATEI GEFUNDEN:
>>backup_writer.js
==================================

const dev = { name: "Meyer", active: false };

const text = ___(dev);

==================================

Das Backup-Skript speichert Entwicklerprofile wieder als Text.

Es nutzt dafür die Methode, die das GEGENTEIL von JSON.parse macht.
`,

    task: `
AUFGABE:
>>Wie heißt die komplette Methode inklusive JSON.?`,

    answer: "JSON.stringify",

    hint: `
Ein Objekt wird zu einem String.
`
},

{
    id: 9,
    title: "Die Initialen",
    difficulty: "Medium",
    description: `[CASEFILE 09]
DATEI GEFUNDEN:
>>initials.js
==================================

const devs = [
    { name: "Meyer",   active: false },
    { name: "Fischer", active: true  },
    { name: "Weber",   active: true  }
];

console.log(devs.map(d => d.name.charAt(0)).join(""));

==================================

Die Ermittler vermuten, dass die Initialen der Entwickler
ein Passwort ergeben.
`,

    task: `
AUFGABE:
>>Was gibt der Code in der Konsole aus?`,

    answer: "MFW",

    hint: `
map() erzeugt für jedes Element einen neuen Wert.
join("") hängt alles ohne Trennzeichen zusammen.
`
},

{
    id: 10,
    title: "Das erste Treffer-Prinzip",
    difficulty: "Medium",
    description: `[CASEFILE 10]
DATEI GEFUNDEN:
>>search.js
==================================

const devs = [
    { name: "Meyer",   active: false },
    { name: "Fischer", active: true  },
    { name: "Weber",   active: true  }
];

const result = devs.___(d => d.active);

==================================

Gesucht wird der ERSTE Entwickler mit aktivem Konto.

Das Ergebnis soll ein einzelnes OBJEKT sein, kein Array.
`,

    task: `
AUFGABE:
>>Welche Array-Methode fehlt?`,

    answer: "find",

    hint: `
filter() liefert ein Array.
Gesucht ist die Methode, die nur den ersten Treffer liefert.
`
},

{
    id: 11,
    title: "Die falsche Reihenfolge",
    difficulty: "Medium",
    description: `[CASEFILE 11]
DATEI GEFUNDEN:
>>access_sort.js
==================================

const times = [12, 4, 100, 7];

times.sort();

console.log(times);

==================================

Die Zugriffszeiten sollten aufsteigend sortiert werden.

Doch sort() ohne Vergleichsfunktion verhält sich in JavaScript
überraschend.
`,

    task: `
AUFGABE:
>>Wie sieht das Array nach dem sort() aus?
>>(Schreibweise ohne Leerzeichen, z. B. [1,2,3])`,

    answer: "[100,12,4,7]",

    hint: `
sort() ohne Funktion vergleicht die Werte als TEXT.
Welcher Text steht im Alphabet zuerst?
`
},

{
    id: 12,
    title: "Identifikation des Entwicklers",
    difficulty: "Medium",
    description: `[CASEFILE 12]
>>WOCHENABSCHLUSS

Das Backup wurde wiederhergestellt. Es kombiniert alle
bisherigen Fundstücke dieser Woche:

==================================

const raw = '[{"name":"Meyer","active":false},{"name":"Fischer","active":true},{"name":"Weber","active":true}]';

const devs = JSON.parse(raw);

const suspect = devs.find(d => d.active);

console.log(suspect.name.toUpperCase());

==================================

Das Programm gibt den Namen des verwendeten Entwicklerprofils aus.
Dieses Wort ist das CODEWORT für Umschlag 2.
`,

    task: `
AUFGABE:
>>Was gibt das Programm in der Konsole aus?`,

    answer: "FISCHER",

    hint: `
parse -> find -> name -> toUpperCase.
Gehe die Schritte nacheinander durch.
`
},

//-------------------------------------------
// WOCHE 3 – Server, API und Datenbank (Codewort: OBJECT)
//-------------------------------------------
{
    id: 13,
    title: "Die Datenbank",
    difficulty: "Easy",
    description: `[CASEFILE 13]
DATEI GEFUNDEN:
>>access_log.sql
==================================

SELECT * FROM AccessLog ___ user = 'root';

==================================

Ein Ermittler benötigt nur die Einträge des Benutzers root.

Die Abfrage soll die Zeilen der Tabelle AccessLog einschränken.
`,

    task: `
AUFGABE:
>>Welches SQL-Schlüsselwort fehlt?`,

    answer: "WHERE",

    hint: `
Es filtert Zeilen anhand einer Bedingung.
`
},

{
    id: 14,
    title: "Der neueste Eintrag zuerst",
    difficulty: "Easy",
    description: `[CASEFILE 14]
DATEI GEFUNDEN:
>>access_log.sql (Fortsetzung)
==================================

SELECT * FROM AccessLog
WHERE user = 'root'
ORDER BY timestamp ___;

==================================

Die Ergebnisse sollen so sortiert werden, dass der NEUESTE
Eintrag oben steht.
`,

    task: `
AUFGABE:
>>Welches Schlüsselwort fehlt?`,

    answer: "DESC",

    hint: `
Das Gegenteil von ASC (aufsteigend).
`
},

{
    id: 15,
    title: "Der Systemabsturz",
    difficulty: "Medium",
    description: `[CASEFILE 15]
DATEI GEFUNDEN:
>>crash_handler.js
==================================

try {
    JSON.parse("{kaputt}");
    console.log("A");
} catch (e) {
    console.log("B");
} finally {
    console.log("C");
}

==================================

Beim Einlesen der beschädigten Serverdaten wird ein Fehler
abgefangen.
`,

    task: `
AUFGABE:
>>Welche Buchstaben werden in welcher Reihenfolge ausgegeben?
>>(ohne Leerzeichen, z. B. XYZ)`,

    answer: "BC",

    hint: `
Ist "{kaputt}" gültiges JSON?
finally läuft immer.
`
},

{
    id: 16,
    title: "Die API-Anfrage",
    difficulty: "Medium",
    description: `[CASEFILE 16]
DATEI GEFUNDEN:
>>api_client.js
==================================

async function loadStatus() {
    const response = ___ fetch("https://intern.example/status");
    return response.json();
}

==================================

Die Funktion ruft den internen Server ab.

fetch() liefert nur ein Versprechen (Promise). Das Programm muss
auf das Ergebnis WARTEN, bevor es weiterarbeitet.
`,

    task: `
AUFGABE:
>>Welches Schlüsselwort fehlt?`,

    answer: "await",

    hint: `
Funktioniert nur innerhalb einer async-Funktion.
`
},

{
    id: 17,
    title: "Der letzte Commit",
    difficulty: "Medium",
    description: `[CASEFILE 17]
>>TERMINAL-MITSCHNITT

==================================

$ ___
commit 9f3a1c2
Author: dev03
Date:   Mon Dec 09 23:41:02
    restore backup

==================================

Der Ermittler wollte die Commit-Historie des Repositorys ansehen.
Der Befehl im Mitschnitt wurde unkenntlich gemacht.
`,

    task: `
AUFGABE:
>>Welcher komplette Git-Befehl zeigt die Commit-Historie an?`,

    answer: "git log",

    hint: `
Zwei Wörter. Das zweite heißt wie ein Protokoll.
`
},

{
    id: 18,
    title: "OBJECT rekonstruiert",
    difficulty: "Hard",
    description: `[CASEFILE 18]
>>WOCHENABSCHLUSS

Die Datenbankabfrage lieferte mehrere Antwortcodes des Servers.
Ein Entschlüsselungsprogramm übersetzt sie in Textbausteine.

Fehlerhafte Codes lösen eine Exception aus und werden abgefangen.

==================================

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

==================================

Dieses Wort ist das CODEWORT für Umschlag 3.
`,

    task: `
AUFGABE:
>>Was gibt das Programm in der Konsole aus?`,

    answer: "OBJECT",

    hint: `
Was passiert bei 500?
Was macht continue nach dem catch?
`
},

//-------------------------------------------
// WOCHE 4 – Die verschlüsselte Spur (Codewort: SANTA)
//-------------------------------------------
{
    id: 19,
    title: "Die Rekursion",
    difficulty: "Medium",
    description: `[CASEFILE 19]
DATEI GEFUNDEN:
>>recursive_trace.js
==================================

function f(n) {
    if (n === 0) return "X";
    return "A" + f(n - 1);
}

console.log(f(3));

==================================

Eine Funktion ruft sich selbst auf.

Der Abbruchfall ist diesmal vorhanden.
`,

    task: `
AUFGABE:
>>Was gibt der Code in der Konsole aus?`,

    answer: "AAAX",

    hint: `
f(3) -> "A" + f(2) -> "A" + "A" + f(1) ...
Bis n === 0 erreicht ist.
`
},

{
    id: 20,
    title: "Das Konto-Objekt",
    difficulty: "Easy",
    description: `[CASEFILE 20]
DATEI GEFUNDEN:
>>account.js
==================================

class Account {
    constructor(user) {
        this.user = user;
    }
}

const acc = ___ Account("root");

==================================

Aus der Klasse Account soll ein konkretes Objekt entstehen.
`,

    task: `
AUFGABE:
>>Welches Schlüsselwort fehlt?`,

    answer: "new",

    hint: `
Es erzeugt eine neue Instanz einer Klasse.
`
},

{
    id: 21,
    title: "Doppelte Systeme",
    difficulty: "Medium",
    description: `[CASEFILE 21]
DATEI GEFUNDEN:
>>network_map.js
==================================

const systems = ["API", "DB", "API", "AUTH", "DB"];

const unique = [...new Set(systems)];

console.log(unique.join(","));

==================================

Die Netzwerkkarte enthält mehrere doppelte Einträge.

Ein Set speichert jeden Wert nur einmal.
`,

    task: `
AUFGABE:
>>Was gibt der Code in der Konsole aus?
>>(Reihenfolge beachten, ohne Leerzeichen)`,

    answer: "API,DB,AUTH",

    hint: `
Die Reihenfolge des ersten Auftretens bleibt erhalten.
`
},

{
    id: 22,
    title: "Die rückwärts gespeicherte Nachricht",
    difficulty: "Hard",
    description: `[CASEFILE 22]
DATEI GEFUNDEN:
>>reverse.js
==================================

const letters = ["a", "b", "c"];

const result = letters.reduce((acc, ch) => ch + acc, "");

console.log(result);

==================================

Eine Nachricht wurde mit reduce() verarbeitet.

Der Zwischenspeicher acc startet als leerer String.
Jeder Buchstabe wird VOR den bisherigen Text gesetzt.
`,

    task: `
AUFGABE:
>>Was gibt der Code in der Konsole aus?`,

    answer: "cba",

    hint: `
Runde 1: "a" + ""
Runde 2: "b" + "a"
Runde 3: ...
`
},

{
    id: 23,
    title: "Die Caesar-Verschlüsselung",
    difficulty: "Hard",
    description: `[CASEFILE 23]
DATEI GEFUNDEN:
>>caesar.js
==================================

function shift(text, n) {
    return [...text]
        .map(ch => String.fromCharCode(ch.charCodeAt(0) + n))
        .join("");
}

console.log(shift("IFMMP", -1));

==================================

charCodeAt() liefert die Zeichennummer eines Buchstabens.
fromCharCode() macht aus einer Nummer wieder ein Zeichen.

Jeder Buchstabe rutscht um n Stellen im Alphabet.
`,

    task: `
AUFGABE:
>>Was gibt der Code in der Konsole aus?`,

    answer: "HELLO",

    hint: `
-1 bedeutet: Jeder Buchstabe rückt einen Platz
im Alphabet zurück.
`
},

{
    id: 24,
    title: "Incident 2412",
    difficulty: "Hard",
    description: `[CASEFILE 24]
>>ABSCHLUSSBERICHT

Aus dem letzten Umschlag wurde das Programm des Angreifers
rekonstruiert. Es kombiniert alle Techniken der letzten Wochen.

==================================

function shift(text, n) {
    return [...text]
        .map(ch => String.fromCharCode(ch.charCodeAt(0) + n))
        .join("");
}

const fragments = ["TBO", "UB", "TBO"];

const unique = [...new Set(fragments)];

const joined = unique.join("");

console.log(shift(joined, -1));

==================================

Das Ergebnis ist die letzte Nachricht des Angreifers.

Dieses Wort ist das CODEWORT für Umschlag 4.
`,

    task: `
AUFGABE:
>>Was gibt das Programm in der Konsole aus?`,

    answer: "SANTA",

    hint: `
Zuerst Duplikate entfernen (Set), dann zusammenfügen (join),
dann jeden Buchstaben um eins zurückschieben.
`
},

];