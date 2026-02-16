let timer;
let timeLeft = 20 * 60; // 20 minutes in seconds
let isRunning = false;
let isWorkSession = true;

const timerDisplay = document.getElementById('timer');
const statusLabel = document.getElementById('status');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function startTimer() {
    if (isRunning) return;

    isRunning = true;
    timer = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            clearInterval(timer);
            isRunning = false;
            switchSession();
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
}

function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    isWorkSession = true;
    timeLeft = 20 * 60;
    statusLabel.textContent = 'Dars vaqti';
    statusLabel.style.color = '#333';
    updateDisplay();
}

function switchSession() {
    isWorkSession = !isWorkSession;
    if (isWorkSession) {
        timeLeft = 20 * 60;
        statusLabel.textContent = 'Dars vaqti';
        statusLabel.style.color = '#333';
        alert('Dars vaqti boshlandi!');
    } else {
        timeLeft = 5 * 60;
        statusLabel.textContent = 'Dam olish vaqti';
        statusLabel.style.color = '#5cb85c'; // Green for break
        alert('Dam olish vaqti boshlandi!');
    }
    updateDisplay();
    startTimer();
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

// Initialize display
updateDisplay();
