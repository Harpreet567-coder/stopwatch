let timeDisplay = document.getElementById("time");
let startStopBtn = document.getElementById("startStopBtn");
let lapBtn = document.getElementById("lapBtn");
let lapsContainer = document.getElementById("laps");

let timer = null;
let milliseconds = 0;
let running = false;
let lapCount = 1;

// Format time
function formatTime(ms) {
  let minutes = Math.floor(ms / 60000);
  let seconds = Math.floor((ms % 60000) / 1000);
  let centiseconds = Math.floor((ms % 1000) / 10);

  return (
    String(minutes).padStart(2, '0') + ":" +
    String(seconds).padStart(2, '0') + ":" +
    String(centiseconds).padStart(2, '0')
  );
}

// Update display
function updateTime() {
  milliseconds += 10;
  timeDisplay.textContent = formatTime(milliseconds);
}

// Start / Stop button
startStopBtn.addEventListener("click", () => {
  if (!running) {
    timer = setInterval(updateTime, 10);
    running = true;

    startStopBtn.textContent = "Stop";
    startStopBtn.classList.add("stop");
    lapBtn.disabled = false;
  } else {
    clearInterval(timer);
    running = false;

    startStopBtn.textContent = "Reset";
    startStopBtn.classList.remove("stop");
  }
});

// Reset after stop
startStopBtn.addEventListener("dblclick", () => {
  if (!running) {
    milliseconds = 0;
    timeDisplay.textContent = "00:00:00";
    lapsContainer.innerHTML = "";
    lapCount = 1;

    startStopBtn.textContent = "Start";
    lapBtn.disabled = true;
  }
});

// Lap button
lapBtn.addEventListener("click", () => {
  if (running) {
    let li = document.createElement("li");

    li.innerHTML = `
      <span>Lap ${lapCount++}</span>
      <span>${formatTime(milliseconds)}</span>
    `;

    lapsContainer.prepend(li);
  }
});