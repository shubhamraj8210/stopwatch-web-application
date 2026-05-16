let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let lapCount = 0;

const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const millisecondsDisplay = document.getElementById('milliseconds');

const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsList = document.getElementById('lapsList');

function startTimer() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateDisplay, 10);
    
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    lapBtn.disabled = false;
}

function pauseTimer() {
    clearInterval(timerInterval);
    elapsedTime = Date.now() - startTime;
    
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
}

function resetTimer() {
    clearInterval(timerInterval);
    startTime = 0;
    elapsedTime = 0;
    lapCount = 0;
    
    minutesDisplay.textContent = '00';
    secondsDisplay.textContent = '00';
    millisecondsDisplay.textContent = '00';
    
    lapsList.innerHTML = '';
    
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
}

function updateDisplay() {
    elapsedTime = Date.now() - startTime;
    
    let tempTime = elapsedTime;
    
    let mins = Math.floor(tempTime / 60000);
    tempTime %= 60000;
    
    let secs = Math.floor(tempTime / 1000);
    let msecs = Math.floor((tempTime % 1000) / 10);

    minutesDisplay.textContent = padTime(mins);
    secondsDisplay.textContent = padTime(secs);
    millisecondsDisplay.textContent = padTime(msecs);
}

function padTime(number) {
    return number.toString().padStart(2, '0');
}

function recordLap() {
    lapCount++;
    const lapTime = `${minutesDisplay.textContent}:${secondsDisplay.textContent}:${millisecondsDisplay.textContent}`;
    
    const li = document.createElement('li');
    li.innerHTML = `<span class="lap-index">Lap ${lapCount}</span> <span>${lapTime}</span>`;
    
    // Add new laps to the top of the list
    lapsList.insertBefore(li, lapsList.firstChild);
}

// Event Listeners
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
lapBtn.addEventListener('click', recordLap);
resetBtn.addEventListener('click', resetTimer);