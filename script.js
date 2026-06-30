let username = "";

function begin() {

    let input = document.getElementById("nameIP");

    username = input.value;

    if (username === "") {

        alert("Please enter your name");

        return;
    }

    document.getElementById("signup").style.display = "none";

    document.getElementById("game").style.display = "block";

    document.getElementById("welcome").innerText =
        "Welcome " + username + " 🌊";

    input.value = "";
}


function play(choice) {

    let choices = ["Rock", "Paper", "Scissor"];

    let randomIndex =
        Math.floor(Math.random() * 3);

    let computerChoice =
        choices[randomIndex];

    let result = "";

    if (choice === computerChoice) {

        result =
            "🌊 It's a Tie! Computer chose " +
            computerChoice;

    }

    else if (
        (choice === "Rock" &&
            computerChoice === "Scissor") ||

        (choice === "Paper" &&
            computerChoice === "Rock") ||

        (choice === "Scissor" &&
            computerChoice === "Paper")
    ) {

        result =
            "🏆 You Win! Computer chose " +
            computerChoice;

    }

    else {

        result =
            "💀 You Lose! Computer chose " +
            computerChoice;

    }

    document.getElementById("result").innerText =
        result;
}


function playAgain() {

    document.getElementById("game").style.display =
        "none";

    document.getElementById("fb").style.display =
        "block";
}


function submitFB() {

    let feedback =
        document.getElementById("feedbackIP").value;

    if (feedback === "") {

        alert("Please enter feedback");

        return;
    }

    alert("🌊 Feedback Submitted!");

    document.getElementById("feedbackIP").value = "";
}


function restartGame() {

    document.getElementById("fb").style.display =
        "none";

    document.getElementById("game").style.display =
        "block";

    document.getElementById("result").innerText = "";
}