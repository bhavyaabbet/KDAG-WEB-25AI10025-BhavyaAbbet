
const quiz = [
    {
        question: "Q1. Who is the President of India ?",
        a: "Ram Nath Kovind",
        b: "Pratibha Patil",
        c: "Draupadi Murmu",
        d: "Pranab Mukherjee",
        ans: "ans3"
    },
    {
        question: "Q2. Which is the largest continent ?",
        a: "Africa",
        b: "Asia",
        c: "North America",
        d: "Antarctica",
        ans: "ans2"
    },
    {
        question: "Q3. When did Quit India Movement start ?",
        a: "1942",
        b: "1937",
        c: "1919",
        d: "1940",
        ans: "ans1"
    },
    {
        question: "Q4. When does summer solstice occur in Northern Hemisphere ?",
        a: "15th May",
        b: "10th June",
        c: "1st April",
        d: "21st June",
        ans: "ans4"
    },
    {
        question: "Q5. Which is the largest mammal ?",
        a: "Rhino",
        b: "Blue Whale",
        c: "Elephant",
        d: "Lion",
        ans: "ans2"
    }
];

const ques = document.querySelector('.question');
const option1 = document.querySelector('#option1');
const option2 = document.querySelector('#option2');
const option3 = document.querySelector('#option3');
const option4 = document.querySelector('#option4');
const ans = document.querySelectorAll(".answers");

let quesIndex = 0;
let score = 0;
let userAnswers = [];

function loadQues() {
    ques.innerText = quiz[quesIndex].question;
    option1.innerText = quiz[quesIndex].a;
    option2.innerText = quiz[quesIndex].b;
    option3.innerText = quiz[quesIndex].c;
    option4.innerText = quiz[quesIndex].d;
}

loadQues();

function getMarkedAns() {
    let markedAns;
    ans.forEach((currAns) => {
        if (currAns.checked) {
            markedAns = currAns.id;
        }
    });
    return markedAns;
}

function deselect() {
    ans.forEach((currAns) => {
        currAns.checked = false;
    });
}

document.querySelector("#submit-btn").addEventListener("click", function () {
    const checkedAns = getMarkedAns();
    userAnswers.push(checkedAns || "none");

    if (checkedAns === quiz[quesIndex].ans) {
        score++;
    }

    quesIndex++;
    deselect();

    if (quesIndex === quiz.length - 1) {
        document.querySelector("#submit-btn").innerHTML = "Submit";
    }

    if (quesIndex < quiz.length) {
        loadQues();
    } else {
        showResult();
    }
});

function showResult() {
    // Map ans1 → a, ans2 → b, etc.
    const mapKey = id => ({ ans1: "a", ans2: "b", ans3: "c", ans4: "d" })[id] || null;

    let resultHTML = `<div id='score'>You scored: ${score}/${quiz.length} 🙂</div>`;
    resultHTML += `<h3 style="margin-top: 20px;">Review:</h3><div class="review">`;

    quiz.forEach((q, index) => {
        const correctKey = mapKey(q.ans);
        const correctOption = correctKey ? q[correctKey] : "Unknown";

        const userAnsId = userAnswers[index];
        const userKey = userAnsId && userAnsId !== "none" ? mapKey(userAnsId) : null;
        const userOption = userKey ? q[userKey] : (userAnsId === "none" ? "Not answered" : "Unknown");

        const color = userAnsId === q.ans ? "green" : (userAnsId === "none" ? "gray" : "red");

        resultHTML += `
            <div class="review-item" style="margin-bottom: 15px; padding: 12px; background: rgba(255,255,255,0.03); border-radius: 8px;">
                <p><strong>${q.question}</strong></p>
                <p>Your Answer: <span style="color:${color}; font-weight:600;">${userOption}</span></p>
                <p>Correct Answer: <span style="color:green; font-weight:600;">${correctOption}</span></p>
            </div>
        `;
    });

    resultHTML += `</div><button class='reload-btn' onclick='location.reload()'>Play Again</button>`;

    document.querySelector(".inner-div").innerHTML = resultHTML;
}

