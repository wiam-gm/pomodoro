
let currentMode = 'pomodoro';
let pomodoroTime = 25 * 60;
let shortBreakTime = 5 * 60;
let longBreakTime = 15 * 60;
let timeLeft = pomodoroTime;
let timer;
let isRunning = false;

const startBtn = document.querySelector(".start");
const stopBtn = document.querySelector(".stop");
const resetBtn = document.querySelector(".reset");
const valueDisplay = document.querySelector(".value");

const tickingSound = new Audio("ticks.mp3");
const alarmSound = new Audio("done.mp3.mp3");

function formatTime() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    valueDisplay.textContent = `${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`;
}

function setMode(mode) {
    clearInterval(timer);
    isRunning = false;
    currentMode = mode;
    tickingSound.pause();

    if (mode === 'pomodoro') {
        timeLeft = pomodoroTime;
    } else if (mode === 'short') {
        timeLeft = shortBreakTime;
    } else if (mode === 'long') {
        timeLeft = longBreakTime;
    }

    formatTime();
    updateActiveButton(mode);
    showStartButton();
}

function updateActiveButton(mode) {
    document.querySelectorAll(".pomodoro, .shortbreak, .longbreak").forEach(btn => {
        btn.classList.remove("active");
    });

    if (mode === "pomodoro") {
        document.querySelector(".pomodoro").classList.add("active");
    } else if (mode === "short") {
        document.querySelector(".shortbreak").classList.add("active");
    } else if (mode === "long") {
        document.querySelector(".longbreak").classList.add("active");
    }
}

function updateTimer() {
    if (timeLeft > 0) {
        timeLeft--;
        formatTime();
        tickingSound.play();
    } else {
        clearInterval(timer);
        alarmSound.play();
        tickingSound.pause();
        isRunning = false;

        if (currentMode === "pomodoro") {
            setMode("short");
        } else {
            setMode("pomodoro");
        }
    }
}

startBtn.addEventListener("click", () => {
    if (!isRunning) {
        timer = setInterval(updateTimer, 1000);
        isRunning = true;
        showStopButton();
    }
});

stopBtn.addEventListener("click", () => {
    clearInterval(timer);
    isRunning = false;
    tickingSound.pause();
    showStartButton();
});

resetBtn.addEventListener("click", () => {
    clearInterval(timer);
    isRunning = false;
    tickingSound.pause();
    setMode(currentMode);
    showStartButton();
});

function showStartButton() {
    startBtn.style.display = "inline-block";
    stopBtn.style.display = "none";
}

function showStopButton() {
    startBtn.style.display = "none";
    stopBtn.style.display = "inline-block";
}

formatTime();
updateActiveButton(currentMode);
showStartButton();


  
  

