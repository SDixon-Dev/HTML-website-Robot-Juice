// Implements the Reader Poll on the homepage and stores vote totals
// in the browser's local storage.

document.addEventListener("DOMContentLoaded", function () {

    // Get poll controls and their labels from index.html
    const yesButton = document.getElementById("PollYes");
    const noButton = document.getElementById("PollNo");
    const yesLabel = document.querySelector('label[for="PollYes"]');
    const noLabel = document.querySelector('label[for="PollNo"]');

    // Stop the script if the poll controls are not present on the page.
    if (!yesButton || !noButton) {
        return;
    }

    // Retrieve vote totals, or initialize them to 0 if none stored yet.
    let yesVotes = Number(localStorage.getItem("yesVotes")) || 0;
    let noVotes = Number(localStorage.getItem("noVotes")) || 0;

    // Record a yes vote and display the updated total.
    yesButton.addEventListener("change", function () {

        yesVotes++;

        localStorage.setItem("yesVotes", yesVotes);

        const yesLabel = document.querySelector('label[for="PollYes"]');

        yesLabel.textContent =
            "Yes - " + yesVotes + " people have responded yes!";
    });

    // Record a no vote and display the updated total.
    noButton.addEventListener("change", function () {

        noVotes++;

        localStorage.setItem("noVotes", noVotes);

        const noLabel = document.querySelector('label[for="PollNo"]');

        noLabel.textContent =
            "No - " + noVotes + " people have responded no!";
    });

});