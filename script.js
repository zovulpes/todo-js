// календарь

const day = document.getElementById("day");
const date = document.getElementById("date");
const month = document.getElementById("month");

var today = new Date();

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = [
  "January",
  "Februrary",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

day.innerHTML = days[today.getDay()];
date.innerHTML = today.getDate();
month.innerHTML = months[today.getMonth()];

// добавление дела

let undone = 0;
let done = 0;
let tasks = 0;

function updateProgress() {
  const doneBar = document.getElementById("done");
  const undoneBar = document.getElementById("not-done");
  const progress = document.getElementById("progress");

  const percent = tasks === 0 ? 0 : (done / tasks) * 100;

  doneBar.style.width = percent + "%";
  undoneBar.style.width = 100 - percent + "%";

  progress.innerHTML = `${done}/${tasks}`;
}

const addBtn = document.getElementById("addBtn");
const popup = document.getElementById("popup");
const container = document.getElementById("container");
const newTaskBtn = document.getElementById("newTask");
const userTask = document.getElementById("userTask");
const main = document.getElementsByTagName("main")[0];

addBtn.addEventListener("click", () => {
  popup.classList.add("open-popup");
  container.classList.add("overlay");
});

newTaskBtn.addEventListener("click", () => {
  const value = userTask.value.trim();

  if (value === "") {
    userTask.classList.toggle("error");
    return;
  }

  addTask(value);

  userTask.value = "";

  undone += 1;
  tasks += 1;
  updateProgress();

  popup.classList.remove("open-popup");
  container.classList.remove("overlay");
});

const doneBar = document.getElementById("done");
const undoneBar = document.getElementById("not-done");
const progress = document.getElementById("progress");

function addTask(taskText) {
  if (taskText.trim() !== "") {
    let task = document.createElement("div");
    task.innerHTML = `
    <div class="left"><svg
            class="unchecked"
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="25"
            viewBox="0 0 120 120"
          >
            <rect
              x="10"
              y="10"
              width="100"
              height="100"
              rx="20"
              ry="20"
              fill="none"
              stroke="#0abab5"
              stroke-width="6"
            />
            <polyline
              points="35,60 53,78 85,42"
              fill="none"
              stroke="#292929"
              stroke-width="8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <svg
            class="checked"
            xmlns="http://www.w3.org/2000/svg"
            width="25"
            height="25"
            viewBox="0 0 120 120"
          >
            <rect
              x="10"
              y="10"
              width="100"
              height="100"
              rx="20"
              ry="20"
              fill="#0abab5"
              stroke="#0abab5"
              stroke-width="6"
            />
            <polyline
              points="35,60 53,78 85,42"
              fill="#0abab5"
              stroke="#292929"
              stroke-width="8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          
          <p>${taskText}</p>
        </div>
          <svg
          class="bin"
          xmlns="http://www.w3.org/2000/svg"
          width="30"
          height="30"
          viewBox="0 0 120 120"
        >
          <!-- Крышка -->
          <line
            x1="28"
            y1="30"
            x2="92"
            y2="30"
            stroke="#0abab5"
            stroke-width="8"
            stroke-linecap="round"
          />

          <!-- Ручка -->
          <path
            d="M48 30 L48 20 Q48 14 55 14 L65 14 Q72 14 72 20 L72 30"
            fill="none"
            stroke="#0abab5"
            stroke-width="5"
            stroke-linecap="round"
          />

          <!-- Корпус -->
          <polygon
            points="38,30 82,30 74,95 46,95"
            fill="none"
            stroke="#0abab5"
            stroke-width="7"
            stroke-linejoin="round"
          />

          <!-- Полоски на корпусе (имитация рёбер) -->
          <line
            x1="44"
            y1="50"
            x2="76"
            y2="50"
            stroke="#0abab5"
            stroke-width="4"
            stroke-linecap="round"
          />
          <line
            x1="43"
            y1="65"
            x2="77"
            y2="65"
            stroke="#0abab5"
            stroke-width="4"
            stroke-linecap="round"
          />
          <line
            x1="45"
            y1="80"
            x2="75"
            y2="80"
            stroke="#0abab5"
            stroke-width="4"
            stroke-linecap="round"
          />
        </svg>`;

    task.classList.add("task");

    // галочка
    const checked = task.querySelector(".checked");
    const unchecked = task.querySelector(".unchecked");

    unchecked.addEventListener("click", () => {
      checked.style.display = "block";
      unchecked.style.display = "none";
      done += 1;
      undone -= 1;
      updateProgress();
    });

    checked.addEventListener("click", () => {
      unchecked.style.display = "block";
      checked.style.display = "none";
      done -= 1;
      undone += 1;
      updateProgress();
    });

    main.append(task);

    // мусорка

    const bin = task.querySelector(".bin");

    bin.addEventListener("click", () => {
      task.remove();
      tasks -= 1;
      done -= 1;
      updateProgress();
    });
  } else {
  }
}
