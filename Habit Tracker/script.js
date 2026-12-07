const STORAGE_KEY = "habit-tracker-data";


const showDate = () => {
  const today = new Date();

  document.getElementById("today-date").textContent =
    today.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
      year: "numeric"
    });
};



const themeBtn = () => {
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";

    document.documentElement.setAttribute(
      "data-theme",
      isDark ? "light" : "dark"
    );
  });
};



const getToday = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};


const loadData = () => {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved) {
    return JSON.parse(saved);
  }

  // Get existing HTML habits for first-time setup
  const habits = [...document.querySelectorAll(".habit-item")].map(item => {
    const checkbox = item.querySelector(".habit-checkbox");

    return {
      id: item.dataset.habitId,
      name: item.querySelector(".habit-name").textContent,
      history: checkbox.checked ? [getToday()] : [],
      createdAt: getToday()
    };
  });

  return { habits };
};

let data = loadData();


// ---------- SAVE DATA ----------
const saveData = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};


// ---------- HABIT STREAK ----------
const getStreak = (history) => {
  const dates = new Set(history);

  let streak = 0;
  const date = new Date();

  if (!dates.has(getToday())) {
    date.setDate(date.getDate() - 1);
  }

  while (dates.has(getDateString(date))) {
    streak++;
    date.setDate(date.getDate() - 1);
  }

  return streak;
};

const getDateString = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};


// ---------- RENDER HABITS ----------
const renderHabits = () => {
  const list = document.getElementById("habit-list");
  list.innerHTML = "";

  data.habits.forEach(habit => {
    const item = document.createElement("li");
    item.className = "habit-item";
    item.dataset.habitId = habit.id;

    const label = document.createElement("label");
    label.className = "habit-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "habit-checkbox";
    checkbox.checked = habit.history.includes(getToday());

    const name = document.createElement("span");
    name.className = "habit-name";
    name.textContent = habit.name;

    label.append(checkbox, name);

    const streak = document.createElement("span");
    const count = getStreak(habit.history);

    streak.className = count === 0
      ? "streak-badge is-zero"
      : "streak-badge";

    streak.textContent = `🔥 ${count}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.type = "button";
    deleteBtn.textContent = "×";
    deleteBtn.setAttribute("aria-label", `Delete ${habit.name}`);

    item.append(label, streak, deleteBtn);
    list.appendChild(item);
  });
};


// ---------- ADD HABIT ----------
const addHabit = () => {
  const form = document.getElementById("add-habit-form");
  const input = document.getElementById("new-habit-input");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = input.value.trim();

    if (name === "") return;

    const habit = {
      id: crypto.randomUUID(),
      name: name,
      history: [],
      createdAt: getToday()
    };

    data.habits.push(habit);

    saveData();
    renderHabits();
    updateStats();
    renderHeatmap();

    input.value = "";
  });
};


// ---------- CHECK / DELETE HABIT ----------
const habitActions = () => {
  const list = document.getElementById("habit-list");

  list.addEventListener("change", (e) => {
    if (!e.target.matches(".habit-checkbox")) return;

    const item = e.target.closest(".habit-item");

    const habit = data.habits.find(
      h => h.id === item.dataset.habitId
    );

    if (e.target.checked) {
      if (!habit.history.includes(getToday())) {
        habit.history.push(getToday());
      }
    } else {
      habit.history = habit.history.filter(
        date => date !== getToday()
      );
    }

    saveData();
    renderHabits();
    updateStats();
    renderHeatmap();
  });

  list.addEventListener("click", (e) => {
    if (!e.target.closest(".delete-btn")) return;

    const item = e.target.closest(".habit-item");

    data.habits = data.habits.filter(
      h => h.id !== item.dataset.habitId
    );

    saveData();
    renderHabits();
    updateStats();
    renderHeatmap();
  });
};


// ---------- CURRENT & BEST STREAK ----------
const getAllStreaks = () => {
  const dates = new Set();

  data.habits.forEach(habit => {
    habit.history.forEach(date => dates.add(date));
  });

  const sorted = [...dates].sort();

  let best = 0;
  let streak = 0;
  let previous = null;

  sorted.forEach(date => {
    const current = new Date(date + "T12:00:00");

    const difference = previous
      ? (current - previous) / 86400000
      : 0;

    streak = difference === 1 ? streak + 1 : 1;

    best = Math.max(best, streak);
    previous = current;
  });

  const currentStreak = getStreak(sorted);

  return { currentStreak, best };
};


// ---------- UPDATE STATISTICS ----------
const updateStats = () => {
  const today = getToday();

  const total = data.habits.length;

  const completed = data.habits.filter(
    habit => habit.history.includes(today)
  ).length;

  const totalCheckins = data.habits.reduce(
    (sum, habit) => sum + habit.history.length,
    0
  );

  const streaks = getAllStreaks();

  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();
  const day = now.getDate();

  let possible = 0;
  let monthlyCompleted = 0;

  data.habits.forEach(habit => {
    const created = new Date(habit.createdAt + "T12:00:00");

    if (created.getFullYear() < year ||
      (created.getFullYear() === year && created.getMonth() <= month)) {

      const startDay = created.getFullYear() === year &&
        created.getMonth() === month
        ? created.getDate()
        : 1;

      possible += day - startDay + 1;

      monthlyCompleted += habit.history.filter(date => {
        const d = new Date(date + "T12:00:00");

        return d.getFullYear() === year &&
          d.getMonth() === month &&
          d.getDate() >= startDay;
      }).length;
    }
  });

  const rate = possible
    ? Math.round((monthlyCompleted / possible) * 100)
    : 0;

  document.querySelector('[data-stat="current-streak"]').innerHTML =
    `${streaks.currentStreak}<span class="stat-unit">days</span>`;

  document.querySelector('[data-stat="best-streak"]').innerHTML =
    `${streaks.best}<span class="stat-unit">days</span>`;

  document.querySelector('[data-stat="completion-rate"]').innerHTML =
    `${rate}<span class="stat-unit">%</span>`;

  document.querySelector('[data-stat="total-checkins"]').textContent =
    totalCheckins;

  // Today's progress
  document.getElementById("habits-progress-text").textContent =
    `${completed} of ${total} done`;

  const progress = total
    ? (completed / total) * 100
    : 0;

  document.getElementById("habits-progress-fill").style.width =
    `${progress}%`;

  const bar = document.querySelector('[role="progressbar"]');

  bar.setAttribute("aria-valuemax", total);
  bar.setAttribute("aria-valuenow", completed);
};


// ---------- HEATMAP ----------
const renderHeatmap = () => {
  const grid = document.getElementById("heatmap-grid");
  const months = document.getElementById("heatmap-months");

  grid.innerHTML = "";
  months.innerHTML = "";

  const activity = {};

  data.habits.forEach(habit => {
    habit.history.forEach(date => {
      activity[date] = (activity[date] || 0) + 1;
    });
  });

  const today = new Date();
  const start = new Date(today);

  start.setDate(start.getDate() - today.getDay() - 77);

  let previousMonth = -1;

  for (let i = 0; i < 84; i++) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);

    const dateString = getDateString(date);
    const count = activity[dateString] || 0;

    const isFuture = date > today;
    const level = Math.min(4, count);

    // Month labels
    if (date.getMonth() !== previousMonth) {
      const label = document.createElement("span");

      label.className = "heatmap-month";
      label.style.gridColumn = Math.floor(i / 7) + 1;
      label.textContent = date.toLocaleDateString("en-US", {
        month: "short"
      });

      months.appendChild(label);
      previousMonth = date.getMonth();
    }

    // Heatmap cells
    const cell = document.createElement("li");

    cell.className = `heatmap-cell level-${level}`;

    if (dateString === getToday()) {
      cell.classList.add("is-today");
    }

    if (isFuture) {
      cell.classList.add("is-future");
      cell.setAttribute("aria-hidden", "true");
    } else {
      const label = count === 0
        ? `No check-ins on ${date.toDateString()}`
        : `${count} check-ins on ${date.toDateString()}`;

      cell.dataset.tooltip = label;
      cell.setAttribute("aria-label", label);
      cell.tabIndex = 0;
    }

    cell.dataset.date = dateString;
    cell.dataset.level = level;

    grid.appendChild(cell);
  }
};


// ---------- START APP ----------
const startApp = () => {
  showDate();
  themeBtn();

  saveData();
  renderHabits();
  addHabit();
  habitActions();
  updateStats();
  renderHeatmap();
};

startApp();