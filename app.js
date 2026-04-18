document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('subject-grid');
    const homeView = document.getElementById('home-view');
    const subjectView = document.getElementById('subject-view');
    const btnBack = document.getElementById('btn-back');
    const timeDisplay = document.getElementById('time-display');
    const timerContainer = document.querySelector('.timer');

    // Content containers
    const elTitle = document.getElementById('subject-title');
    const elContext = document.getElementById('subject-context');
    const elAff1 = document.getElementById('subject-aff1');
    const elAff2 = document.getElementById('subject-aff2');
    const elAff3 = document.getElementById('subject-aff3');
    const elAff4 = document.getElementById('subject-aff4');
    const cardAff3 = document.getElementById('card-aff3');
    const cardAff4 = document.getElementById('card-aff4');
    
    // Corrections
    const corr1 = document.getElementById('correction-1');
    const corr2 = document.getElementById('correction-2');
    const corr3 = document.getElementById('correction-3');
    const corr4 = document.getElementById('correction-4');
    const badge1 = document.getElementById('badge-1');
    const badge2 = document.getElementById('badge-2');
    const badge3 = document.getElementById('badge-3');
    const badge4 = document.getElementById('badge-4');
    const exp1 = document.getElementById('exp-1');
    const exp2 = document.getElementById('exp-2');
    const exp3 = document.getElementById('exp-3');
    const exp4 = document.getElementById('exp-4');
    const btnCorr1 = document.getElementById('btn-corr-1');
    const btnCorr2 = document.getElementById('btn-corr-2');
    const btnCorr3 = document.getElementById('btn-corr-3');
    const btnCorr4 = document.getElementById('btn-corr-4');

    let timerInterval = null;
    let timeRemaining = 15 * 60; // 15 minutes
    let currentSubjectId = null;

    // Load Grid
    if (window.subjects && grid) {
        window.subjects.forEach(subject => {
            const div = document.createElement('div');
            div.className = 'subject-item';
            div.id = `item-${subject.id}`;
            div.textContent = `Sujet ${subject.id}`;
            div.addEventListener('click', () => openSubject(subject));
            grid.appendChild(div);
        });
    }

    // Formatting MathJax
    function typesetMath() {
        if (window.MathJax) {
            MathJax.typesetPromise();
        }
    }

    // Timer Logic
    function startTimer() {
        clearInterval(timerInterval);
        timeRemaining = 15 * 60;
        updateTimeDisplay();
        timerContainer.classList.remove('warning');

        timerInterval = setInterval(() => {
            timeRemaining--;
            updateTimeDisplay();
            
            if (timeRemaining <= 60) {
                timerContainer.classList.add('warning');
            }

            if (timeRemaining <= 0) {
                clearInterval(timerInterval);
                timeDisplay.textContent = "00:00";
            }
        }, 1000);
    }

    function updateTimeDisplay() {
        const m = Math.floor(timeRemaining / 60);
        const s = timeRemaining % 60;
        timeDisplay.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }

    function openSubject(subject) {
        currentSubjectId = subject.id;
        
        // Hide Home, Show Subject
        homeView.classList.add('hidden');
        subjectView.classList.remove('hidden');

        // Populate Data
        elTitle.textContent = `Sujet ${subject.id}`;
        elContext.innerHTML = subject.context;
        
        elAff1.innerHTML = subject.affirmation1.text;
        badge1.textContent = subject.affirmation1.verite;
        badge1.className = `badge ${subject.affirmation1.verite.toLowerCase()}`;
        exp1.innerHTML = subject.affirmation1.exp;
        
        elAff2.innerHTML = subject.affirmation2.text;
        badge2.textContent = subject.affirmation2.verite;
        badge2.className = `badge ${subject.affirmation2.verite.toLowerCase()}`;
        exp2.innerHTML = subject.affirmation2.exp;

        if (subject.affirmation3 && cardAff3) {
            cardAff3.classList.remove('hidden');
            elAff3.innerHTML = subject.affirmation3.text;
            badge3.textContent = subject.affirmation3.verite;
            badge3.className = `badge ${subject.affirmation3.verite.toLowerCase()}`;
            exp3.innerHTML = subject.affirmation3.exp;
            corr3.classList.add('hidden');
            btnCorr3.textContent = "Afficher correction 3";
        } else if (cardAff3) {
            cardAff3.classList.add('hidden');
        }

        if (subject.affirmation4 && cardAff4) {
            cardAff4.classList.remove('hidden');
            elAff4.innerHTML = subject.affirmation4.text;
            badge4.textContent = subject.affirmation4.verite;
            badge4.className = `badge ${subject.affirmation4.verite.toLowerCase()}`;
            exp4.innerHTML = subject.affirmation4.exp;
            corr4.classList.add('hidden');
            btnCorr4.textContent = "Afficher correction 4";
        } else if (cardAff4) {
            cardAff4.classList.add('hidden');
        }

        // Reset UI states
        corr1.classList.add('hidden');
        corr2.classList.add('hidden');
        btnCorr1.textContent = "Afficher correction 1";
        btnCorr2.textContent = "Afficher correction 2";

        window.scrollTo(0,0);
        startTimer();
        
        // Delay typeset slightly to ensure DOM is updated
        setTimeout(typesetMath, 10);
    }

    // Event listeners back button
    btnBack.addEventListener('click', () => {
        clearInterval(timerInterval);
        subjectView.classList.add('hidden');
        homeView.classList.remove('hidden');
        
        // Mark as completed/visited
        const item = document.getElementById(`item-${currentSubjectId}`);
        if(item) {
            item.classList.add('completed');
        }
    });

    // Event listeners toggles
    btnCorr1.addEventListener('click', () => {
        const isHidden = corr1.classList.contains('hidden');
        if (isHidden) {
            corr1.classList.remove('hidden');
            btnCorr1.textContent = "Masquer correction 1";
        } else {
            corr1.classList.add('hidden');
            btnCorr1.textContent = "Afficher correction 1";
        }
    });

    btnCorr2.addEventListener('click', () => {
        const isHidden = corr2.classList.contains('hidden');
        if (isHidden) {
            corr2.classList.remove('hidden');
            btnCorr2.textContent = "Masquer correction 2";
        } else {
            corr2.classList.add('hidden');
            btnCorr2.textContent = "Afficher correction 2";
        }
    });

    if (btnCorr3) {
        btnCorr3.addEventListener('click', () => {
            const isHidden = corr3.classList.contains('hidden');
            if (isHidden) {
                corr3.classList.remove('hidden');
                btnCorr3.textContent = "Masquer correction 3";
            } else {
                corr3.classList.add('hidden');
                btnCorr3.textContent = "Afficher correction 3";
            }
        });
    }

    if (btnCorr4) {
        btnCorr4.addEventListener('click', () => {
            const isHidden = corr4.classList.contains('hidden');
            if (isHidden) {
                corr4.classList.remove('hidden');
                btnCorr4.textContent = "Masquer correction 4";
            } else {
                corr4.classList.add('hidden');
                btnCorr4.textContent = "Afficher correction 4";
            }
        });
    }
});
