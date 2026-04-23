// =====================
// ALL 100 USCIS QUESTIONS
// WITH MULTIPLE CHOICE
// =====================
const allQuestions = [
    {
        question: "What is the supreme law of the land?",
        correct: "The Constitution",
        choices: ["The Bill of Rights", "The Constitution", "The Declaration of Independence", "The Amendments"]
    },
    {
        question: "What does the Constitution do?",
        correct: "Sets up the government and protects basic rights of Americans",
        choices: [
            "Sets up the government and protects basic rights of Americans",
            "Declares independence from Britain",
            "Lists all the laws of the United States",
            "Creates the military"
        ]
    },
    {
        question: "What do we call the first ten amendments to the Constitution?",
        correct: "The Bill of Rights",
        choices: ["The Constitution", "The Declaration", "The Bill of Rights", "The Federal Laws"]
    },
    {
        question: "How many amendments does the Constitution have?",
        correct: "Twenty-seven (27)",
        choices: ["Ten (10)", "Twenty (20)", "Twenty-seven (27)", "Thirty (30)"]
    },
    {
        question: "What are the two major political parties in the United States?",
        correct: "Democratic and Republican",
        choices: ["Liberal and Conservative", "Democratic and Republican", "Federal and State", "North and South"]
    },
    {
        question: "How many branches of government does the United States have?",
        correct: "Three (3)",
        choices: ["One (1)", "Two (2)", "Three (3)", "Four (4)"]
    },
    {
        question: "What are the three branches of government?",
        correct: "Legislative, Executive, and Judicial",
        choices: [
            "President, Congress, and Military",
            "Federal, State, and Local",
            "Legislative, Executive, and Judicial",
            "Senate, House, and Courts"
        ]
    },
    {
        question: "What is the name of the President of the United States now?",
        correct: "Joe Biden / Donald Trump",
        choices: ["Barack Obama", "Joe Biden / Donald Trump", "George Bush", "Bill Clinton"]
    },
    {
        question: "What is the capital of the United States?",
        correct: "Washington, D.C.",
        choices: ["New York City", "Los Angeles", "Washington, D.C.", "Chicago"]
    },
    {
        question: "What are the two parts of the U.S. Congress?",
        correct: "The Senate and the House of Representatives",
        choices: [
            "The President and the Courts",
            "The Senate and the House of Representatives",
            "The Democrats and the Republicans",
            "The Federal and State governments"
        ]
    },
    {
        question: "How many U.S. Senators are there?",
        correct: "One hundred (100)",
        choices: ["Fifty (50)", "Seventy-five (75)", "One hundred (100)", "Four hundred thirty-five (435)"]
    },
    {
        question: "We elect a U.S. Senator for how many years?",
        correct: "Six (6) years",
        choices: ["Two (2) years", "Four (4) years", "Six (6) years", "Eight (8) years"]
    },
    {
        question: "How many U.S. Representatives are there?",
        correct: "Four hundred thirty-five (435)",
        choices: ["One hundred (100)", "Two hundred (200)", "Three hundred (300)", "Four hundred thirty-five (435)"]
    },
    {
        question: "We elect a U.S. Representative for how many years?",
        correct: "Two (2) years",
        choices: ["Two (2) years", "Four (4) years", "Six (6) years", "Eight (8) years"]
    },
    {
        question: "Who makes the federal laws in the United States?",
        correct: "Congress",
        choices: ["The President", "Congress", "The Supreme Court", "The Governor"]
    },
    {
        question: "What does the judicial branch do?",
        correct: "Reviews and explains laws",
        choices: [
            "Makes the laws",
            "Runs the military",
            "Reviews and explains laws",
            "Collects taxes"
        ]
    },
    {
        question: "What is the highest court in the United States?",
        correct: "The Supreme Court",
        choices: ["The Federal Court", "The District Court", "The Supreme Court", "The Appeals Court"]
    },
    {
        question: "How many justices are on the Supreme Court?",
        correct: "Nine (9)",
        choices: ["Six (6)", "Seven (7)", "Eight (8)", "Nine (9)"]
    },
    {
        question: "Who is the Commander in Chief of the military?",
        correct: "The President",
        choices: ["The Vice President", "The Secretary of Defense", "The President", "The General"]
    },
    {
        question: "For how long do we elect the President?",
        correct: "Four (4) years",
        choices: ["Two (2) years", "Four (4) years", "Six (6) years", "Eight (8) years"]
    },
    {
        question: "How many times can a President be elected?",
        correct: "Two (2) times",
        choices: ["One (1) time", "Two (2) times", "Three (3) times", "Unlimited times"]
    },
    {
        question: "What are the colors of the American flag?",
        correct: "Red, white, and blue",
        choices: ["Red and white", "Blue and white", "Red, white, and blue", "Red, white, and green"]
    },
    {
        question: "How many stars are on the American flag?",
        correct: "Fifty (50)",
        choices: ["Thirteen (13)", "Twenty-five (25)", "Forty-eight (48)", "Fifty (50)"]
    },
    {
        question: "How many stripes are on the American flag?",
        correct: "Thirteen (13)",
        choices: ["Ten (10)", "Thirteen (13)", "Twenty (20)", "Fifty (50)"]
    },
    {
        question: "What is the national anthem of the United States?",
        correct: "The Star-Spangled Banner",
        choices: ["America the Beautiful", "God Bless America", "The Star-Spangled Banner", "My Country Tis of Thee"]
    },
    {
        question: "When do we celebrate Independence Day?",
        correct: "July 4th",
        choices: ["January 1st", "July 4th", "November 11th", "December 25th"]
    },
    {
        question: "What country did the United States declare independence from?",
        correct: "Great Britain",
        choices: ["France", "Spain", "Great Britain", "Germany"]
    },
    {
        question: "When was the Declaration of Independence adopted?",
        correct: "July 4, 1776",
        choices: ["July 4, 1770", "July 4, 1776", "July 4, 1789", "July 4, 1800"]
    },
    {
        question: "Who was the first President of the United States?",
        correct: "George Washington",
        choices: ["Abraham Lincoln", "Thomas Jefferson", "George Washington", "John Adams"]
    },
    {
        question: "Who was President during World War II?",
        correct: "Franklin D. Roosevelt and Harry S. Truman",
        choices: [
            "Woodrow Wilson and Calvin Coolidge",
            "Franklin D. Roosevelt and Harry S. Truman",
            "Dwight D. Eisenhower",
            "Herbert Hoover"
        ]
    },
    {
        question: "Who was President during the Civil War?",
        correct: "Abraham Lincoln",
        choices: ["George Washington", "Thomas Jefferson", "Abraham Lincoln", "Ulysses S. Grant"]
    },
    {
        question: "What did the Emancipation Proclamation do?",
        correct: "Freed the slaves in Confederate states",
        choices: [
            "Ended World War II",
            "Gave women the right to vote",
            "Freed the slaves in Confederate states",
            "Created the Bill of Rights"
        ]
    },
    {
        question: "What movement tried to end racial discrimination?",
        correct: "The civil rights movement",
        choices: [
            "The labor movement",
            "The women's suffrage movement",
            "The civil rights movement",
            "The independence movement"
        ]
    },
    {
        question: "What was the main concern of the United States during the Cold War?",
        correct: "Communism",
        choices: ["Terrorism", "Communism", "Nuclear war", "Immigration"]
    },
    {
        question: "What amendment gave women the right to vote?",
        correct: "The 19th Amendment",
        choices: ["The 13th Amendment", "The 15th Amendment", "The 19th Amendment", "The 26th Amendment"]
    },
    {
        question: "What amendment ended slavery?",
        correct: "The 13th Amendment",
        choices: ["The 1st Amendment", "The 13th Amendment", "The 15th Amendment", "The 19th Amendment"]
    },
    {
        question: "What is freedom of religion?",
        correct: "You can practice any religion or no religion",
        choices: [
            "You must follow the government's religion",
            "Only Christians can practice religion",
            "You can practice any religion or no religion",
            "Religion is not allowed in America"
        ]
    },
    {
        question: "What are two rights in the First Amendment?",
        correct: "Freedom of speech and freedom of religion",
        choices: [
            "Right to vote and right to bear arms",
            "Freedom of speech and freedom of religion",
            "Right to trial and right to education",
            "Freedom of press and right to work"
        ]
    },
    {
        question: "How old do citizens have to be to vote for President?",
        correct: "Eighteen (18) and older",
        choices: ["Sixteen (16) and older", "Eighteen (18) and older", "Twenty-one (21) and older", "Twenty-five (25) and older"]
    },
    {
        question: "What is the national bird of the United States?",
        correct: "The bald eagle",
        choices: ["The robin", "The dove", "The bald eagle", "The hawk"]
    },
    {
        question: "What is the economic system of the United States?",
        correct: "Capitalist economy",
        choices: ["Communist economy", "Socialist economy", "Capitalist economy", "Federal economy"]
    },
    {
        question: "What is the name of the national holiday on the 4th Thursday of November?",
        correct: "Thanksgiving",
        choices: ["Christmas", "Independence Day", "Thanksgiving", "Labor Day"]
    },
    {
        question: "Why did the colonists fight the British?",
        correct: "Because of high taxes and no representation",
        choices: [
            "Because of religious differences",
            "Because of slavery",
            "Because of high taxes and no representation",
            "Because of land disputes"
        ]
    },
    {
        question: "Who wrote the Declaration of Independence?",
        correct: "Thomas Jefferson",
        choices: ["George Washington", "Benjamin Franklin", "Thomas Jefferson", "John Adams"]
    },
    {
        question: "What happened at the Constitutional Convention?",
        correct: "The Constitution was written",
        choices: [
            "The Declaration of Independence was signed",
            "The Constitution was written",
            "The Civil War ended",
            "The Bill of Rights was added"
        ]
    },
    {
        question: "There were 13 original states. Name one of them.",
        correct: "Virginia",
        choices: ["Florida", "Texas", "Virginia", "California"]
    },
    {
        question: "What is one right or freedom from the First Amendment?",
        correct: "Freedom of speech",
        choices: ["Right to bear arms", "Freedom of speech", "Right to vote", "Right to education"]
    },
    {
        question: "Who does a U.S. Senator represent?",
        correct: "All people of the state",
        choices: [
            "Only people who voted for them",
            "Only their political party",
            "All people of the state",
            "Only citizens born in the state"
        ]
    },
    {
        question: "What is the Statue of Liberty?",
        correct: "A symbol of freedom and democracy",
        choices: [
            "The first president's home",
            "A symbol of freedom and democracy",
            "The first Capitol building",
            "A war memorial"
        ]
    },
    {
        question: "Name one responsibility that is only for United States citizens.",
        correct: "Serve on a jury or vote in a federal election",
        choices: [
            "Pay taxes",
            "Obey the law",
            "Serve on a jury or vote in a federal election",
            "Go to school"
        ]
    },
    {
        question: "What is one promise you make when you become a United States citizen?",
        correct: "Give up loyalty to other countries and defend the Constitution",
        choices: [
            "Learn to speak Spanish",
            "Give up loyalty to other countries and defend the Constitution",
            "Move to Washington D.C.",
            "Join the military"
        ]
    }
];

// =====================
// OFFICER INTERVIEW CONTROLLER
// =====================

// Game state
let gameQuestions = [];
let currentQuestion = 0;
let correctCount = 0;
let wrongCount = 0;
let studentName = '';

// =====================
// INITIALIZE
// =====================
function initOfficer() {
    // Set default student name
    studentName = 'Practice Student';
    updateConnectionStatus();
}

// =====================
// UPDATE CONNECTION STATUS
// =====================
function updateConnectionStatus() {
    // Always "ready" since officer controls everything
    document.getElementById('connectionStatus').innerHTML = '🎯 Practice Mode - Officer controls both roles';
    document.getElementById('connectionStatus').style.color = '#2196F3';
    document.getElementById('startBtn').disabled = false;
}

// =====================
// START INTERVIEW
// =====================
function startInterview() {
    // Shuffle and pick 10 questions
    gameQuestions = shuffle([...allQuestions]).slice(0, 10);
    currentQuestion = 0;
    correctCount = 0;
    wrongCount = 0;

    // Set student name
    document.getElementById('studentNameDisplay').textContent = studentName;

    // Show question display
    document.getElementById('questionDisplay').style.display = 'block';
    document.getElementById('scoreDisplay').style.display = 'block';
    document.getElementById('responseMonitor').style.display = 'block';

    // Hide start button, show next button
    document.getElementById('startBtn').style.display = 'none';
    document.getElementById('nextBtn').style.display = 'inline-block';

    showQuestionToOfficer();
}

// =====================
// SHOW QUESTION TO OFFICER
// =====================
function showQuestionToOfficer() {
    const q = gameQuestions[currentQuestion];

    document.getElementById('officerQuestionText').textContent = q.question;
    document.getElementById('questionToRead').textContent = q.question;
    document.getElementById('correctAnswer').textContent = q.correct;

    // Show simulate student section
    document.getElementById('simulateStudent').style.display = 'block';
    document.getElementById('studentAnswerDisplay').style.display = 'none';
    document.getElementById('evaluationControls').style.display = 'none';
    document.getElementById('officerFeedback').textContent = '';

    // Clear previous answer
    document.getElementById('simulatedAnswer').value = '';
    document.getElementById('simulatedAnswer').focus();
}

// =====================
// SUBMIT SIMULATED STUDENT ANSWER
// =====================
function submitSimulatedAnswer() {
    const answerInput = document.getElementById('simulatedAnswer');
    const answerText = answerInput.value.trim();

    if (answerText.length === 0) {
        return;
    }

    // Display the answer
    document.getElementById('studentAnswerText').textContent = answerText;
    document.getElementById('simulateStudent').style.display = 'none';
    document.getElementById('studentAnswerDisplay').style.display = 'block';

    // Show evaluation controls
    document.getElementById('evaluationControls').style.display = 'block';
}

// =====================
// OFFICER EVALUATES ANSWER
// =====================
function evaluateAnswer(isCorrect) {
    const q = gameQuestions[currentQuestion];

    if (isCorrect) {
        correctCount++;
        document.getElementById('officerFeedback').innerHTML = '✅ <strong>Correct!</strong>';
        document.getElementById('officerFeedback').style.color = '#4CAF50';
    } else {
        wrongCount++;
        document.getElementById('officerFeedback').innerHTML = '❌ <strong>Incorrect.</strong> Correct answer: ' + q.correct;
        document.getElementById('officerFeedback').style.color = '#f44336';
    }

    // Update score display
    document.getElementById('correctCount').textContent = correctCount;
    document.getElementById('wrongCount').textContent = wrongCount;

    // Hide evaluation controls
    document.getElementById('evaluationControls').style.display = 'none';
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

    // Update officer display
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('endBtn').style.display = 'inline-block';
    document.getElementById('officerFeedback').innerHTML =
        `<strong>Interview Complete!</strong><br>Student ${passed ? 'PASSED' : 'FAILED'} with ${correctCount}/10 correct.`;
}

// =====================
// UTILITY FUNCTIONS
// =====================
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Initialize when page loads
window.onload = initOfficer;