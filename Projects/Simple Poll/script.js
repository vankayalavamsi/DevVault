const options = document.getElementById("options");
const voteBtn = document.getElementById("vote");
const message = document.getElementById("message");
const results = document.getElementById("results");

// Poll Options
const pollOptions = [
    "HTML & CSS",
    "JavaScript",
    "Python",
    "React"
];

// Vote Counts
let votes = [0, 0, 0, 0];

let hasVoted = false;

// Display Options
function displayOptions() {

    options.innerHTML = "";

    pollOptions.forEach((option, index) => {

        const label = document.createElement("label");

        const radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "poll";
        radio.value = index;

        label.appendChild(radio);
        label.appendChild(document.createTextNode(option));

        options.appendChild(label);

    });
}

// Submit Vote
voteBtn.addEventListener("click", function () {

    if (hasVoted) {
        message.textContent = "You have already voted!";
        return;
    }

    const selected = document.querySelector(
        'input[name="poll"]:checked'
    );

    if (!selected) {
        message.textContent = "Please select an option!";
        message.style.color = "#e74c3c";
        return;
    }

    const selectedIndex = Number(selected.value);

    votes[selectedIndex]++;

    hasVoted = true;

    message.textContent = "Thank you for voting! 🎉";
    message.style.color = "#27ae60";

    // Disable voting options
    document.querySelectorAll(
        'input[name="poll"]'
    ).forEach(input => {
        input.disabled = true;
    });

    voteBtn.disabled = true;

    displayResults();
});

// Display Results
function displayResults() {

    results.innerHTML = "<h3>Poll Results</h3>";

    const totalVotes = votes.reduce(
        (sum, vote) => sum + vote, 0
    );

    pollOptions.forEach((option, index) => {

        const percentage = totalVotes === 0
            ? 0
            : (votes[index] / totalVotes) * 100;

        const item = document.createElement("div");

        const title = document.createElement("p");

        title.textContent =
            `${option}: ${votes[index]} votes (${percentage.toFixed(0)}%)`;

        const progress = document.createElement("progress");

        progress.max = 100;
        progress.value = percentage;

        item.appendChild(title);
        item.appendChild(progress);

        results.appendChild(item);

    });

    const total = document.createElement("p");

    total.textContent = `Total Votes: ${totalVotes}`;

    results.appendChild(total);
}

// Initial Display
displayOptions();
displayResults();