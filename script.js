// Questions Array
const questions = [
{
    question: "Which planet is known as the Red Planet?",
    answers: ["Earth", "Mars", "Venus", "Jupiter"],
    correct: 1
},

{
    question: "Who wrote the Ramayana?",
    answers: ["Valmiki", "Kalidas", "Tulsidas", "Vyas"],
    correct: 0
},

{
    question: "What is the capital of Japan?",
    answers: ["Beijing", "Tokyo", "Seoul", "Bangkok"],
    correct: 1
},

{
    question: "How many continents are there on Earth?",
    answers: ["5", "6", "7", "8"],
    correct: 2
},

{
    question: "Which is the largest ocean in the world?",
    answers: ["Indian Ocean", "Atlantic Ocean", "Pacific Ocean", "Arctic Ocean"],
    correct: 2
}
];

let currentQuestion = 0;
let score = 0;

const question = document.getElementById("question");
const options = document.querySelectorAll(".option");
const nextBtn = document.getElementById("nextBtn");
const result = document.getElementById("result");

// Load Question Function
function loadQuestion() {

    let q = questions[currentQuestion];

    question.innerText = q.question;

    options.forEach((button, index) => {

        // Reset button styles
        button.disabled = false;
        button.style.backgroundColor = "#3498db";
        button.innerText = q.answers[index];

        button.onclick = () => {

            // Disable all buttons after one answer
            options.forEach(btn => btn.disabled = true);

            // Show correct answer in green
            options[q.correct].style.backgroundColor = "green";

            if (index === q.correct) {
                score++;
            } else {
                // Show wrong answer in red
                button.style.backgroundColor = "red";
            }

            // Show next button
            nextBtn.style.display = "block";
        };

    });

    // Hide next button initially
    nextBtn.style.display = "none";
}

// First Question
loadQuestion();


// Next Button
nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        question.innerText = "Quiz Finished!";

        document.querySelector(".options").style.display = "none";

        nextBtn.style.display = "none";

        result.innerHTML = `
        <h2>Your Score: ${score}/${questions.length}</h2>
        `;

    }

});


// Joke API
const jokeBtn = document.getElementById("jokeBtn");
const jokeBox = document.getElementById("jokeBox");

jokeBtn.addEventListener("click", async () => {

    try {

        const response = await fetch(
            "https://official-joke-api.appspot.com/random_joke"
        );

        const data = await response.json();

        jokeBox.innerHTML = `
            <h3>${data.setup}</h3>
            <p>${data.punchline}</p>
        `;

    } catch (error) {

        jokeBox.innerHTML = "<p>Unable to fetch joke.</p>";

    }

});