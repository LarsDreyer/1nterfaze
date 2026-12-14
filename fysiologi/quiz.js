document.addEventListener("DOMContentLoaded", () => {
    // DOM Elements
    const setupScreen = document.getElementById("setup-screen");
    const quizScreen = document.getElementById("quiz-screen");
    const resultScreen = document.getElementById("result-screen");

    const topicBreakdown = document.getElementById("topic-breakdown");
    const topicSelect = document.getElementById("topic-select");
    const lengthSelect = document.getElementById("length-select");
    const shuffleCheckbox = document.getElementById("shuffle-questions");
    const instantFeedbackCheckbox = document.getElementById("instant-feedback");
    const startBtn = document.getElementById("start-btn");

    const questionCounter = document.getElementById("question-counter");
    const questionTopic = document.getElementById("question-topic");
    const scorePill = document.getElementById("score-pill");
    const progressFill = document.getElementById("progress-fill");
    const questionText = document.getElementById("question-text");
    const optionsContainer = document.getElementById("options-container");
    const feedbackBox = document.getElementById("feedback-box");
    const feedbackStatus = document.getElementById("feedback-status");
    const feedbackExplanation = document.getElementById("feedback-explanation");
    const quitBtn = document.getElementById("quit-btn");
    const nextBtn = document.getElementById("next-btn");

    const finalPercentage = document.getElementById("final-percentage");
    const finalScoreText = document.getElementById("final-score-text");
    const gradeBadge = document.getElementById("grade-badge");
    const gradeDescription = document.getElementById("grade-description");
    const categoryResults = document.getElementById("category-results");
    const wrongAnswersList = document.getElementById("wrong-answers-list");
    const retryWrongBtn = document.getElementById("retry-wrong-btn");
    const restartBtn = document.getElementById("restart-btn");

    // Quiz State
    let activeQuestions = [];
    let currentIndex = 0;
    let score = 0;
    let userAnswers = [];
    let wrongQuestionsPool = [];
    let instantFeedback = true;

    // Initialize Topic Breakdown & Dropdown
    function initSetup() {
        const counts = {};
        QUESTIONS.forEach(q => {
            counts[q.topic] = (counts[q.topic] || 0) + 1;
        });

        topicBreakdown.innerHTML = "";
        Object.entries(counts).forEach(([topic, count]) => {
            // Breakdown chip
            const chip = document.createElement("div");
            chip.className = "dist-item";
            chip.innerHTML = `<span>${topic}</span><span class="dist-count">${count} spm</span>`;
            topicBreakdown.appendChild(chip);

            // Select option
            const opt = document.createElement("option");
            opt.value = topic;
            opt.textContent = `${topic} (${count} spørsmål)`;
            topicSelect.appendChild(opt);
        });
    }

    function shuffleArray(arr) {
        const copy = [...arr];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function startQuiz(customPool = null) {
        instantFeedback = instantFeedbackCheckbox.checked;
        let pool = customPool ? [...customPool] : [...QUESTIONS];

        if (!customPool) {
            const selectedTopic = topicSelect.value;
            if (selectedTopic !== "ALL") {
                pool = pool.filter(q => q.topic === selectedTopic);
            }

            if (shuffleCheckbox.checked) {
                pool = shuffleArray(pool);
            }

            const maxLen = parseInt(lengthSelect.value, 10);
            if (pool.length > maxLen) {
                pool = pool.slice(0, maxLen);
            }
        } else if (shuffleCheckbox.checked) {
            pool = shuffleArray(pool);
        }

        activeQuestions = pool;
        currentIndex = 0;
        score = 0;
        userAnswers = [];

        setupScreen.classList.add("hidden");
        resultScreen.classList.add("hidden");
        quizScreen.classList.remove("hidden");

        renderQuestion();
    }

    function renderQuestion() {
        const q = activeQuestions[currentIndex];
        const total = activeQuestions.length;

        questionCounter.textContent = `Spørsmål ${currentIndex + 1} / ${total}`;
        questionTopic.textContent = `${q.topic} (${q.sessions})`;
        scorePill.textContent = instantFeedback ? `Poeng: ${score}` : `Besvart: ${currentIndex}`;
        progressFill.style.width = `${(currentIndex / total) * 100}%`;

        questionText.textContent = q.question;
        optionsContainer.innerHTML = "";
        feedbackBox.classList.add("hidden");
        feedbackBox.classList.remove("correct-box", "wrong-box");
        nextBtn.classList.add("hidden");

        const letters = ["A", "B", "C", "D"];
        q.options.forEach((optText, idx) => {
            const btn = document.createElement("button");
            btn.className = "option-btn";
            btn.innerHTML = `<span class="option-letter">${letters[idx]}</span><span>${optText}</span>`;
            btn.addEventListener("click", () => handleSelect(idx));
            optionsContainer.appendChild(btn);
        });
    }

    function handleSelect(selectedIdx) {
        const q = activeQuestions[currentIndex];
        const isCorrect = selectedIdx === q.correctIndex;
        const buttons = optionsContainer.querySelectorAll(".option-btn");

        buttons.forEach(b => b.disabled = true);

        if (isCorrect) {
            score++;
        }

        userAnswers.push({
            questionObj: q,
            selectedIndex: selectedIdx,
            isCorrect: isCorrect
        });

        if (instantFeedback) {
            scorePill.textContent = `Poeng: ${score}`;
            buttons[selectedIdx].classList.add(isCorrect ? "correct" : "wrong");
            if (!isCorrect) {
                buttons[q.correctIndex].classList.add("correct");
            }

            feedbackBox.classList.remove("hidden");
            feedbackBox.classList.add(isCorrect ? "correct-box" : "wrong-box");
            feedbackStatus.textContent = isCorrect ? "Riktig!" : "Feil svar";
            feedbackStatus.className = `feedback-status ${isCorrect ? "text-success" : "text-error"}`;
            feedbackExplanation.textContent = q.explanation;
        } else {
            buttons[selectedIdx].classList.add("selected");
        }

        nextBtn.textContent = currentIndex === activeQuestions.length - 1 ? "Se resultat" : "Neste spørsmål →";
        nextBtn.classList.remove("hidden");
    }

    function nextQuestion() {
        currentIndex++;
        if (currentIndex < activeQuestions.length) {
            renderQuestion();
        } else {
            showResults();
        }
    }

    function calculateGrade(pct) {
        // Based on UiS IDR 118/131 sensorveiledning thresholds (~89% A, ~77% B, ~62% C, ~50% D, ~39% E)
        if (pct >= 89) return { grade: "A", desc: "Fremragende prestasjon som klart utmerker seg i fysiologi." };
        if (pct >= 77) return { grade: "B", desc: "Meget god prestasjon med solid oversikt over pensum." };
        if (pct >= 62) return { grade: "C", desc: "Jevnt god prestasjon som tilfredsstiller de fleste krav." };
        if (pct >= 50) return { grade: "D", desc: "Akseptabel prestasjon, men med vesentlige mangler i enkelte temaer." };
        if (pct >= 39) return { grade: "E", desc: "Prestasjonen tilfredsstiller minimumskravene, men ikke mer." };
        return { grade: "F", desc: "Ikke bestått – repeter temaene med lavest uttelling og prøv igjen." };
    }

    function showResults() {
        quizScreen.classList.add("hidden");
        resultScreen.classList.remove("hidden");

        const total = activeQuestions.length;
        const pct = Math.round((score / total) * 100);
        finalPercentage.textContent = `${pct}%`;
        finalScoreText.textContent = `${score} / ${total} riktige`;

        const gradeInfo = calculateGrade(pct);
        gradeBadge.textContent = `Estimert karakter: ${gradeInfo.grade}`;
        gradeDescription.textContent = gradeInfo.desc;

        // Category breakdown
        const catStats = {};
        userAnswers.forEach(item => {
            const t = item.questionObj.topic;
            if (!catStats[t]) catStats[t] = { correct: 0, total: 0 };
            catStats[t].total++;
            if (item.isCorrect) catStats[t].correct++;
        });

        categoryResults.innerHTML = "";
        Object.entries(catStats).forEach(([topic, st]) => {
            const catPct = Math.round((st.correct / st.total) * 100);
            const row = document.createElement("div");
            row.className = "cat-row";
            row.innerHTML = `
                <div class="cat-row-top">
                    <span>${topic}</span>
                    <span>${st.correct} / ${st.total} (${catPct}%)</span>
                </div>
                <div class="cat-bar-bg">
                    <div class="cat-bar-fill" style="width: ${catPct}%"></div>
                </div>
            `;
            categoryResults.appendChild(row);
        });

        // Wrong answers list
        wrongQuestionsPool = userAnswers.filter(a => !a.isCorrect).map(a => a.questionObj);
        wrongAnswersList.innerHTML = "";

        if (wrongQuestionsPool.length === 0) {
            retryWrongBtn.classList.add("hidden");
            wrongAnswersList.innerHTML = `<p class="muted-text">Ingen feil! Du svarte riktig på alle spørsmålene.</p>`;
        } else {
            retryWrongBtn.classList.remove("hidden");
            userAnswers.filter(a => !a.isCorrect).forEach(item => {
                const q = item.questionObj;
                const div = document.createElement("div");
                div.className = "wrong-item";
                div.innerHTML = `
                    <div class="wrong-item-topic">${q.topic}</div>
                    <div class="wrong-item-q">${q.question}</div>
                    <div class="wrong-item-ans text-error"><strong>Ditt svar:</strong> ${q.options[item.selectedIndex]}</div>
                    <div class="wrong-item-ans text-success"><strong>Riktig svar:</strong> ${q.options[q.correctIndex]}</div>
                    <div class="wrong-item-exp">${q.explanation}</div>
                `;
                wrongAnswersList.appendChild(div);
            });
        }
    }

    // Event Listeners
    startBtn.addEventListener("click", () => startQuiz());
    nextBtn.addEventListener("click", nextQuestion);
    quitBtn.addEventListener("click", () => {
        if (confirm("Er du sikker på at du vil avslutte quizen og gå tilbake til start?")) {
            quizScreen.classList.add("hidden");
            setupScreen.classList.remove("hidden");
        }
    });
    retryWrongBtn.addEventListener("click", () => startQuiz(wrongQuestionsPool));
    restartBtn.addEventListener("click", () => {
        resultScreen.classList.add("hidden");
        setupScreen.classList.remove("hidden");
    });

    initSetup();
});
