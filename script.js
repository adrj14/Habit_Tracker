let habits = loadData();

const input = document.getElementById("habitInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("habitList");
const emptyState = document.getElementById("emptyState");

addBtn.addEventListener("click", addHabit);
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addHabit();
});

function addHabit() {
    const name = input.value.trim();
    if (name === "") return;

    habits.push({
        id: Date.now().toString(),
        name: name,
        streak: 0,
        completedToday: false
    });

    input.value = "";
    saveData();
    renderHabits();
    input.focus();
}

function toggleHabit(id) {
    const habit = habits.find(h => h.id === id);
    if (!habit) return;

    habit.completedToday = !habit.completedToday;
    habit.streak += habit.completedToday ? 1 : -1;
    if (habit.streak < 0) habit.streak = 0;

    saveData();
    renderHabits();
}

function deleteHabit(id) {
    habits = habits.filter(h => h.id !== id);
    saveData();
    renderHabits();
}

function renderHabits() {
    list.innerHTML = "";

    if (habits.length === 0) {
        emptyState.style.display = "block";
        return;
    }
    emptyState.style.display = "none";

    habits.forEach(habit => {
        const li = document.createElement("li");

        li.innerHTML = `
            <div class="habit-info">
                <input type="checkbox" ${habit.completedToday ? "checked" : ""}
                    onchange="toggleHabit('${habit.id}')" />
                <span class="habit-name ${habit.completedToday ? "completed" : ""}">${escapeHtml(habit.name)}</span>
                <span class="streak">🔥 ${habit.streak} day${habit.streak === 1 ? "" : "s"}</span>
            </div>
            <button class="delete-btn" onclick="deleteHabit('${habit.id}')" title="Delete habit">✕</button>
        `;

        list.appendChild(li);
    });
}

function saveData() {
    localStorage.setItem("habits", JSON.stringify(habits));
}

function loadData() {
    const stored = localStorage.getItem("habits");
    return stored ? JSON.parse(stored) : [];
}

function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

renderHabits();