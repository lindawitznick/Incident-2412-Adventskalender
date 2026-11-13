import { loadSidebarData } from "./shared.js";
import { challenges } from "./challenges.js";

const log = document.getElementById("investigation-log");

const solvedCases = JSON.parse(localStorage.getItem("solvedCases")) || [];

if (solvedCases.length === 0) {

    log.innerHTML = "<p>Noch keine Fälle gelöst.</p>";

} else {
    solvedCases.forEach(caseId => {
        const entry = document.createElement("p");

        const challenge = challenges.find(c => c.id === caseId);

        entry.textContent = `✓ CASE ${String(caseId).padStart(2, "0")} - ${challenge.title}`;
        log.appendChild(entry);
    });
}

const stats = document.getElementById("logbook-stats");

stats.textContent = `${solvedCases.length} von 24 Fällen gelöst`;

const tokenList = document.getElementById("token-list");

const tokens = [
    localStorage.getItem("token1"),
    localStorage.getItem("token2"),
    localStorage.getItem("token3")
];

tokens.forEach(token => {

    if (token) {

        const p = document.createElement("p");
        p.textContent = token;
        tokenList.appendChild(p);
    }

});

loadSidebarData();