/* Read the uploaded CSV database and display its rows in the page. */
const csvBody = document.getElementById("csv-body");
const csvStatus = document.getElementById("csv-status");

async function loadCsv() {
    try {
        const response = await fetch("../data/example_wait.csv");

        if (!response.ok) {
            throw new Error("The CSV file could not be loaded.");
        }

        const csv = await response.text();
        const lines = csv.trim().split("\n");
        const headers = lines[0].trim().split(",");
        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].trim().split(",");

            if (values.length !== headers.length) {
                throw new Error("An invalid CSV row was found.");
            }

            const row = document.createElement("tr");

            /* Skip the index column; show the date and four metrics. */
            for (let j = 1; j < values.length; j++) {
                const cell = document.createElement("td");
                cell.textContent = j === 1 ? values[j].split("T")[0] : values[j];
                row.appendChild(cell);
            }

            csvBody.appendChild(row);
        }

        csvStatus.textContent = (lines.length - 1) + " daily records loaded.";
    } catch (error) {
        csvBody.textContent = "";
        csvStatus.textContent = "Unable to display the CSV. You can still download the example file above.";
    }
}

loadCsv();

/* Reflect validated feedback back to the visitor without a database. */
const feedbackForm = document.getElementById("feedback-form");
const feedbackResult = document.getElementById("feedback-result");

feedbackForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const topic = document.getElementById("topic").value;
    const rating = document.getElementById("rating").value;

    feedbackResult.textContent = "Thank you for your feedback! You selected " +
        topic + " as your most useful topic and rated the website: " +
        rating + ". Your response was not stored or sent.";
});
