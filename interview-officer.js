// =====================
// ALL 50 USCIS QUESTIONS
// =====================
const allQuestions = [
    {
        question: "What is the supreme law of the land?",
        correct: "The Constitution"
    },
    {
        question: "What does the Constitution do?",
        correct: "Sets up the government and protects basic rights of Americans"
    },
    {
        question: "What do we call the first ten amendments to the Constitution?",
        correct: "The Bill of Rights"
    },
    {
        question: "How many amendments does the Constitution have?",
        correct: "Twenty-seven (27)"
    },
    {
        question: "What are the two major political parties in the United States?",
        correct: "Democratic and Republican"
    },
    {
        question: "How many branches of government does the United States have?",
        correct: "Three (3)"
    },
    {
        question: "What are the three branches of government?",
        correct: "Legislative, Executive, and Judicial"
    },
    {
        question: "What is the name of the President of the United States now?",
        correct: "Donald Trump"
    },
    {
        question: "What is the capital of the United States?",
        correct: "Washington, D.C."
    },
    {
        question: "What are the two parts of the U.S. Congress?",
        correct: "The Senate and the House of Representatives"
    },
    {
        question: "How many U.S. Senators are there?",
        correct: "One hundred (100)"
    },
    {
        question: "We elect a U.S. Senator for how many years?",
        correct: "Six (6) years"
    },
    {
        question: "How many U.S. Representatives are there?",
        correct: "Four hundred thirty-five (435)"
    },
    {
        question: "We elect a U.S. Representative for how many years?",
        correct: "Two (2) years"
    },
    {
        question: "Who makes the federal laws in the United States?",
        correct: "Congress"
    },
    {
        question: "What does the judicial branch do?",
        correct: "Reviews and explains laws"
    },
    {
        question: "What is the highest court in the United States?",
        correct: "The Supreme Court"
    },
    {
        question: "How many justices are on the Supreme Court?",
        correct: "Nine (9)"
    },
    {
        question: "Who is the Commander in Chief of the military?",
        correct: "The President"
    },
    {
        question: "For how long do we elect the President?",
        correct: "Four (4) years"
    },
    {
        question: "How many times can a President be elected?",
        correct: "Two (2) times"
    },
    {
        question: "What are the colors of the American flag?",
        correct: "Red, white, and blue"
    },
    {
        question: "How many stars are on the American flag?",
        correct: "Fifty (50)"
    },
    {
        question: "How many stripes are on the American flag?",
        correct: "Thirteen (13)"
    },
    {
        question: "What is the national anthem of the United States?",
        correct: "The Star-Spangled Banner"
    },
    {
        question: "When do we celebrate Independence Day?",
        correct: "July 4th"
    },
    {
        question: "What country did the United States declare independence from?",
        correct: "Great Britain"
    },
    {
        question: "When was the Declaration of Independence adopted?",
        correct: "July 4, 1776"
    },
    {
        question: "Who was the first President of the United States?",
        correct: "George Washington"
    },
    {
        question: "Who was President during World War II?",
        correct: "Franklin D. Roosevelt and Harry S. Truman"
    },
    {
        question: "Who was President during the Civil War?",
        correct: "Abraham Lincoln"
    },
    {
        question: "What did the Emancipation Proclamation do?",
        correct: "Freed the slaves in Confederate states"
    },
    {
        question: "What movement tried to end racial discrimination?",
        correct: "The civil rights movement"
    },
    {
        question: "What was the main concern of the United States during the Cold War?",
        correct: "Communism"
    },
    {
        question: "What amendment gave women the right to vote?",
        correct: "The 19th Amendment"
    },
    {
        question: "What amendment ended slavery?",
        correct: "The 13th Amendment"
    },
    {
        question: "What is freedom of religion?",
        correct: "You can practice any religion or no religion"
    },
    {
        question: "What are two rights in the First Amendment?",
        correct: "Freedom of speech and freedom of religion"
    },
    {
        question: "How old do citizens have to be to vote for President?",
        correct: "Eighteen (18) and older"
    },
    {
        question: "What is the national bird of the United States?",
        correct: "The bald eagle"
    },
    {
        question: "What is the economic system of the United States?",
        correct: "Capitalist economy"
    },
    {
        question: "What is the name of the national holiday on the 4th Thursday of November?",
        correct: "Thanksgiving"
    },
    {
        question: "Why did the colonists fight the British?",
        correct: "Because of high taxes and no representation"
    },
    {
        question: "Who wrote the Declaration of Independence?",
        correct: "Thomas Jefferson"
    },
    {
        question: "What happened at the Constitutional Convention?",
        correct: "The Constitution was written"
    },
    {
        question: "There were 13 original states. Name one of them.",
        correct: "Virginia"
    },
    {
        question: "What is one right or freedom from the First Amendment?",
        correct: "Freedom of speech"
    },
    {
        question: "Who does a U.S. Senator represent?",
        correct: "All people of the state"
    },
    {
        question: "What is the Statue of Liberty?",
        correct: "A symbol of freedom and democracy"
    },
    {
        question: "Name one responsibility that is only for United States citizens.",
        correct: "Serve on a jury or vote in a federal election"
    },
    {
        question: "What is one promise you make when you become a United States citizen?",
        correct: "Give up loyalty to other countries and defend the Constitution"
    }
];

// =====================
// GAME STATE
// =====================
let gameQuestions = [];
let currentQuestion = 0;
let correctCount = 0;
let wrongCount = 0;

// =====================
// INITIALIZE
// =====================
function initOfficer() {
    document.getElementById('studentNameDisplay').textContent = 'Practice Student';
    document.getElementById('connectionStatus').innerHTML =
        '🎯 Practice Mode - Officer controls both roles';
    document.getElementById('connectionStatus').style.color = '#2196F3';
}

// =====================
// START INTERVIEW
// =====================
function startInterview() {
    // Shuffle and pick 10 questions
    gameQuestions = shuffleArray([...allQuestions]).slice(0, 10);
    currentQuestion = 0;
    correctCount = 0;
    wrongCount = 0;

    // Reset score display
    document.getElementById('correctCount').textContent = 0;
    document.getElementById('wrongCount').textContent = 0;

    // Hide start section, show interview section
    document.getElementById('startSection').style.display = 'none';
    document.getElementById('interviewSection').style.display = 'block';

    showQuestionToOfficer();
}

// =====================
// SHOW QUESTION
// =====================
function showQuestionToOfficer() {
    const q = gameQuestions[currentQuestion];

    document.getElementById('officerQuestionText').textContent = q.question;
    document.getElementById('correctAnswer').textContent = q.correct;
    document.getElementById('officerFeedback').textContent = '';
    document.getElementById('officerFeedback').style.color = '';

    // Show Next, hide End
    document.getElementById('nextBtn').style.display = 'inline-block';
    document.getElementById('endBtn').style.display = 'none';
}

// =====================
// MARK CORRECT
// =====================
function markCorrect() {
    correctCount++;
    document.getElementById('correctCount').textContent = correctCount;

    // Auto go to next question
    nextQuestion();
}

// =====================
// MARK WRONG
// =====================
function markWrong() {
    wrongCount++;
    document.getElementById('wrongCount').textContent = wrongCount;

    // Auto go to next question
    nextQuestion();
}

// =====================
// NEXT QUESTION
// =====================
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion >= 10) {
        endInterview();
        return;
    }

    showQuestionToOfficer();
}

// =====================
// SHOW QUESTION
// =====================
function showQuestionToOfficer() {
    const q = gameQuestions[currentQuestion];

    // Update question text and answer
    document.getElementById('officerQuestionText').textContent = q.question;
    document.getElementById('correctAnswer').textContent = q.correct;
    document.getElementById('officerFeedback').textContent = '';
    document.getElementById('officerFeedback').style.color = '';

    // Update counter
    document.getElementById('questionCounter').textContent =
        `Question ${currentQuestion + 1} of 10`;

    // Update answered count
    document.getElementById('questionAnswered').textContent =
        `Answered: ${currentQuestion}`;

    // Update progress bar
    const percent = (currentQuestion / 10) * 100;
    document.getElementById('progressBar').style.width = percent + '%';
}

// =====================
// END INTERVIEW
// =====================
function endInterview() {
    const passed = correctCount >= 6;

    // Hide judge buttons
    document.getElementById('endBtn').style.display = 'inline-block';
    document.querySelector('.judge-buttons').style.display = 'none';
    document.querySelector('.question-counter').style.display = 'none';
    document.querySelector('.progress-bar-container').style.display = 'none';

    document.getElementById('officerFeedback').innerHTML =
        `<div style="text-align:center; padding: 20px;">
            <div style="font-size: 3rem;">${passed ? '🎉' : '😔'}</div>
            <strong style="font-size: 1.5rem;">Interview Complete!</strong><br><br>
            Student <strong>${passed ? '✅ PASSED' : '❌ FAILED'}</strong>
            with ${correctCount}/10 correct.<br><br>
            <span style="font-size: 0.9rem; color: #888;">
                Need 6/10 to pass the real USCIS test.
            </span>
        </div>`;

    document.getElementById('officerFeedback').style.color =
        passed ? '#4CAF50' : '#f44336';
}
// =====================
// NEXT QUESTION
// =====================
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion >= 10) {
        endInterview();
        return;
    }

    showQuestionToOfficer();
}

// =====================
// END INTERVIEW
// =====================
function endInterview() {
    const passed = correctCount >= 6;

    // Hide judge buttons and progress
    document.querySelector('.judge-buttons').style.display = 'none';
    document.querySelector('.question-counter').style.display = 'none';
    document.querySelector('.progress-bar-container').style.display = 'none';
    document.querySelector('.question-display').style.display = 'none';
    document.getElementById('endBtn').style.display = 'none';

    if (passed) {
        document.getElementById('officerFeedback').innerHTML = `
            <div class="result-card pass-card">

                <div class="result-badge">🎉</div>
                <h2 class="result-title pass-title">CONGRATULATIONS!</h2>
                <p class="result-subtitle">You have passed the civics portion of your
                    naturalization interview.</p>

                <div class="result-score">
                    <span class="score-number">${correctCount}/10</span>
                    <span class="score-label">Civics Questions Passed</span>
                </div>

                <div class="officer-statement pass-statement">
                    <p>👮 <strong>Officer says:</strong></p>
                    <p><em>"Congratulations! You have passed the civics test.
                    You answered ${correctCount} out of 10 questions correctly.
                    You will receive a notice in the mail with the date and location
                    of your <strong>Oath of Allegiance ceremony</strong>.
                    On that day, you will officially become a
                    United States citizen. Congratulations again!"</em></p>
                </div>

                <div class="next-steps">
                    <h3>📋 What Happens Next:</h3>
                    <ul>
                        <li>📬 You will receive an <strong>N-445 form</strong> in the mail</li>
                        <li>📅 Attend your <strong>Oath of Allegiance ceremony</strong></li>
                        <li>📜 Receive your <strong>Certificate of Naturalization</strong></li>
                        <li>🗳️ You can now <strong>register to vote!</strong></li>
                        <li>🛂 Apply for a <strong>U.S. Passport</strong></li>
                    </ul>
                </div>

                <button class="btn-restart" onclick="restartInterview()">
                    🔄 Start New Interview
                </button>
            </div>
        `;
    } else {
        document.getElementById('officerFeedback').innerHTML = `
            <div class="result-card fail-card">

                <div class="result-badge">📋</div>
                <h2 class="result-title fail-title">Interview Not Passed</h2>
                <p class="result-subtitle">You did not pass the civics portion
                    of your naturalization interview.</p>

                <div class="result-score">
                    <span class="score-number">${correctCount}/10</span>
                    <span class="score-label">Need at least 6 to pass</span>
                </div>

                <div class="officer-statement fail-statement">
                    <p>👮 <strong>Officer says:</strong></p>
                    <p><em>"I'm sorry, but you did not pass the civics test today.
                    You answered ${correctCount} out of 10 questions correctly,
                    and you need at least 6 correct answers to pass.
                    You will be scheduled for a <strong>second interview</strong>
                    between 60 and 90 days from today.
                    Please continue to study the 100 civics questions
                    before your next appointment."</em></p>
                </div>

                <div class="next-steps">
                    <h3>📋 What Happens Next:</h3>
                    <ul>
                        <li>📬 You will receive a <strong>second interview notice</strong></li>
                        <li>⏰ Second interview scheduled <strong>60–90 days</strong> from today</li>
                        <li>📚 Study all <strong>100 USCIS civics questions</strong></li>
                        <li>❗ If you fail the second interview, your
                            <strong>application may be denied</strong></li>
                    </ul>
                </div>

                <button class="btn-restart" onclick="restartInterview()">
                    🔄 Try Again
                </button>
            </div>
        `;
    }
}

// =====================
// RESTART INTERVIEW
// =====================
function restartInterview() {
    // Reset everything
    document.getElementById('officerFeedback').innerHTML = '';
    document.querySelector('.judge-buttons').style.display = 'flex';
    document.querySelector('.question-counter').style.display = 'flex';
    document.querySelector('.progress-bar-container').style.display = 'block';
    document.querySelector('.question-display').style.display = 'block';

    // Start fresh
    startInterview();
}
// =====================
// SHUFFLE (renamed to avoid conflicts)
// =====================
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// =====================
// START ON LOAD
// =====================
window.onload = initOfficer;