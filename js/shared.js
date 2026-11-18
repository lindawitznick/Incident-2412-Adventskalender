export function loadSidebarData() {

    // Beweisstücke
    const evidence = JSON.parse(localStorage.getItem("evidence")) || [];
    const evidenceCount = document.getElementById("evidence-count");

    if (evidenceCount) {
        const count = evidence.filter(value => value).length;
        evidenceCount.textContent = `${count}/4`;
    }


    // Gelöste Cases
    let solved = 0;

    for (let i = 1; i <= 24; i++) {
        if (localStorage.getItem(`case-${i}`) === "solved") {
            solved++;
        }
    }

    const solvedCount = document.getElementById("solved-count");
    if (solvedCount) {
        solvedCount.textContent = `${solved} / 24`;
        // Incident Status

        const incidentStatus = document.getElementById("incident-status");

        if (incidentStatus) {

            const solved = localStorage.getItem("incidentSolved");

            if (solved === "true") {

                incidentStatus.textContent = "SOLVED";

                incidentStatus.style.color = "#00ff88";

            } else {

                incidentStatus.textContent = "ACTIVE";

                incidentStatus.style.color = "#ff204e";
            }
        }
    }
}

const evidence = JSON.parse(localStorage.getItem("evidence")) || [];

if (document.getElementById("evidence1")) {

    document.getElementById("evidence1").value = evidence[0] || "";
    document.getElementById("evidence2").value = evidence[1] || "";
    document.getElementById("evidence3").value = evidence[2] || "";
    document.getElementById("evidence4").value = evidence[3] || "";
}

//-----------------

const evidenceModal = document.getElementById("evidence-modal");
const beweisBox = document.getElementById("beweis-box");

if (evidenceModal && beweisBox) {
    beweisBox.addEventListener("click", () => {
        evidenceModal.classList.remove("hidden");
    });

    //schließen
    document.getElementById("close-evidence").addEventListener("click", () => {
        evidenceModal.classList.add("hidden");

    });

    //speichern

    document.getElementById("save-evidence").addEventListener("click", () => {
        const values = [
            document.getElementById("evidence1").value,
            document.getElementById("evidence2").value,
            document.getElementById("evidence3").value,
            document.getElementById("evidence4").value
        ];

        localStorage.setItem("evidence", JSON.stringify(values));

        const count =
            values.filter(v => v.trim() !== "").length;

        document.getElementById("evidence-count").textContent = `${count}/4`;

        if (
            values[0] === "7" &&
            values[1] === "6" &&
            values[2] === "3" &&
            values[3] === "2"
        ) {

            localStorage.setItem("decoderUnlocked", "true");
            window.location.href = "passwort.html";
        }

    });
}

//----- linke Seite Buttons
const fallBtn = document.getElementById("fall-btn");
if (fallBtn) {
    fallBtn.addEventListener("click", () => {
        window.location.href = "cases.html";
    });
}

const startBtn = document.getElementById("start-btn");
if (startBtn) {
    startBtn.addEventListener("click", () => {
        window.location.href = "index.html";
    });
}

const ermittlerBtn = document.getElementById("ermittler-btn");
if (ermittlerBtn) {
    ermittlerBtn.addEventListener("click", () => {
        window.location.href = "logbook.html";
    });
}

const finalBtn = document.getElementById("final-btn");

if (finalBtn) {
    finalBtn.addEventListener("click", () => {

        const evidence = JSON.parse(localStorage.getItem("evidence")) || [];

        const count = evidence.filter(value => value.trim() !== "").length;

        if (count === 4) {

            window.location.href = "passwort.html";

        } else {

            alert("Es wurden noch nicht alle Beweisstücke gefunden.");
        }
    });
}

const savedInvestigator = localStorage.getItem("investigator");

if (savedInvestigator && document.getElementById("investigator-name")) {
    document.getElementById("investigator-name").textContent = savedInvestigator;
}

const investigatorModal = document.getElementById("investigator-modal");

const investigatorBox = document.getElementById("investigator-box");
if (investigatorModal && investigatorBox) {

    investigatorBox.addEventListener("click", () => {

        investigatorModal.classList.remove("hidden");
    });

    document.getElementById("close-investigator").addEventListener("click", () => {

        investigatorModal.classList.add("hidden");
    });

    document.getElementById("save-investigator").addEventListener("click", () => {

        const name = document.getElementById("investigator-input").value.trim();

        if (!name) {
            return;
        }

        localStorage.setItem("investigator", name);

        const investigatorName = document.getElementById("investigator-name");

        if (investigatorName) {
            investigatorName.textContent = name;
        }

        investigatorModal.classList.add("hidden");

    });
}


