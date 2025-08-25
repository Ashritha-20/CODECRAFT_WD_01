let timer;
let [hours, minutes, seconds] = [0, 0, 0];
let running = false;

const display = document.querySelector(".display");
const laps = document.getElementById("laps");

document.getElementById("start").addEventListener("click", startTimer);
document.getElementById("pause").addEventListener("click", pauseTimer);
document.getElementById("reset").addEventListener("click", resetTimer);
document.getElementById("lap").addEventListener("click", recordLap);

function startTimer() {
  if (!running) {
    running = true;
    timer = setInterval(updateTime, 1000);
  }
}

function pauseTimer() {
  running = false;
  clearInterval(timer);
}

function resetTimer() {
  running = false;
  clearInterval(timer);
  [hours, minutes, seconds] = [0, 0, 0];
  display.innerText = "00:00:00";
  laps.innerHTML = "";
}

function updateTime() {
  seconds++;
  if (seconds == 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes == 60) {
    minutes = 0;
    hours++;
  }

  let h = String(hours).padStart(2, "0");
  let m = String(minutes).padStart(2, "0");
  let s = String(seconds).padStart(2, "0");

  display.innerText = `${h}:${m}:${s}`;
}

function recordLap() {
  if (running) {
    const li = document.createElement("li");
    li.innerText = display.innerText;
    laps.appendChild(li);
  }
}
