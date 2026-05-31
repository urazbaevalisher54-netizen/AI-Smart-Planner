const clock = document.getElementById("clock");
const date = document.getElementById("date");

function updateClock() {
const now = new Date();

clock.innerHTML = now.toLocaleTimeString();
date.innerHTML = now.toLocaleDateString();

}

setInterval(updateClock, 1000);
updateClock();

const tips = [
"Bugungi eng muhim vazifadan boshlang.",
"Telefonni kamroq ishlating.",
"Har 50 daqiqada dam oling.",
"Katta maqsadlarni kichik qismlarga bo'ling.",
"Vaqtingizni rejalashtiring."
];

const tipText = document.getElementById("tipText");

setInterval(() => {
tipText.innerHTML =
tips[Math.floor(Math.random() * tips.length)];
}, 5000);

const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskTime = document.getElementById("taskTime");
const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");

loadTasks();

addBtn.onclick = () => {

const text = taskInput.value.trim();
const time = taskTime.value;

if (text === "") return;

const task = {
    text: text,
    time: time,
    done: false,
    alarmed: false
};

saveTask(task);

taskInput.value = "";
taskTime.value = "";

renderTasks();

};

function saveTask(task) {

let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

tasks.push(task);

localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
);

}

function renderTasks() {

pendingList.innerHTML = "";
completedList.innerHTML = "";

let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

let doneCount = 0;

tasks.forEach((task, index) => {

    const li =
        document.createElement("li");

    li.innerHTML = `

<div>
<b>${task.text}</b><br>
<small>${task.time}</small>
</div>
`;    const btn =
        document.createElement("button");

    if (task.done) {

        btn.innerHTML = "↩";

        completedList.appendChild(li);

        doneCount++;

    } else {

        btn.innerHTML = "✔";

        pendingList.appendChild(li);
    }

    btn.onclick = () => {

        tasks[index].done =
            !tasks[index].done;

        localStorage.setItem(
            "tasks",
            JSON.stringify(tasks)
        );

        renderTasks();
    };

    li.appendChild(btn);
});

updateProgress(
    doneCount,
    tasks.length
);

}

function updateProgress(done, total) {

const bar =
    document.getElementById("progressBar");

if (total === 0) {

    bar.style.width = "0%";

    return;
}

const percent =
    (done / total) * 100;

bar.style.width =
    percent + "%";

}

function loadTasks() {
renderTasks();
}

// ===== ALARM =====

const alarm = new Audio("ringtone.mp3");

setInterval(() => {

let tasks =
    JSON.parse(
        localStorage.getItem("tasks")
    ) || [];

const now = new Date();

const currentTime =
    String(now.getHours()).padStart(2, "0")
    + ":" +
    String(now.getMinutes()).padStart(2, "0");

tasks.forEach((task, index) => {

    if (
        task.time === currentTime &&
        !task.done &&
        !task.alarmed
    ) {

        alarm.play();

        alert(
            "🔔 Eslatma!\n\n" +
            task.text +
            "\n\nVaqti keldi!"
        );

        if (navigator.vibrate) {
            navigator.vibrate([500, 300, 500]);
        }

        tasks[index].alarmed = true;
    }

});

localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
);

}, 1000);