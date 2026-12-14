const today = new Date();
const dayNames = new Intl.DateTimeFormat("en", { weekday: "short" });
const weekDates = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const sampleEvents = [
  { day: 0, time: "9:00 AM", title: "Plan the week", category: "work" },
  { day: 1, time: "4:00 PM", title: "Study session", category: "school" },
  { day: 3, time: "5:30 PM", title: "Evening walk", category: "personal" },
  { day: 4, time: "3:00 PM", title: "Project check-in", category: "work" },
  { day: 6, time: "7:00 PM", title: "Read a chapter", category: "personal" },
];

const weekRange = document.querySelector("#week-range");
const weekGrid = document.querySelector("#week-grid");
const sampleLabel = document.querySelector("#sample-label");
const emptyWeek = document.querySelector("#empty-week");
const apiStatus = document.querySelector("#api-status");
let weekOffset = 0;

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function dateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function createEvent(event) {
  const item = document.createElement("li");
  item.className = `event event--${event.category}`;

  const time = document.createElement("span");
  time.className = "event-time";
  time.textContent = event.time;

  const title = document.createElement("span");
  title.className = "event-title";
  title.textContent = event.title;

  item.append(time, title);
  return item;
}

function createDay(date, events) {
  const key = dateKey(date);
  const isToday = key === dateKey(today);
  const item = document.createElement("li");
  item.className = "day";
  item.classList.toggle("is-today", isToday);

  const heading = document.createElement("h3");
  heading.className = "day-heading";

  const number = document.createElement("time");
  number.className = "day-number";
  number.dateTime = key;
  number.textContent = date.getDate();
  if (isToday) number.setAttribute("aria-current", "date");
  heading.append(number, dayNames.format(date));
  item.append(heading);

  if (events.length) {
    const list = document.createElement("ul");
    list.className = "events";
    list.setAttribute("role", "list");
    list.append(...events.map(createEvent));
    item.append(list);
  }

  return item;
}

function renderWeek() {
  const daysSinceMonday = (today.getDay() + 6) % 7;
  const firstDay = addDays(today, weekOffset * 7 - daysSinceMonday);
  const events = weekOffset === 0 ? sampleEvents : [];

  weekRange.textContent = weekDates.formatRange(firstDay, addDays(firstDay, 6));
  sampleLabel.hidden = events.length === 0;
  emptyWeek.hidden = events.length > 0;
  weekGrid.replaceChildren(...Array.from({ length: 7 }, (_, day) => {
    return createDay(addDays(firstDay, day), events.filter((event) => event.day === day));
  }));
}

async function checkConnection() {
  try {
    const response = await fetch("/api/health", { cache: "no-store" });
    if (!response.ok || (await response.json()).status !== "ok") {
      throw new Error("Unexpected server response");
    }
    apiStatus.dataset.state = "connected";
    apiStatus.textContent = "Server connected";
  } catch {
    apiStatus.dataset.state = "unavailable";
    apiStatus.textContent = "Server unavailable";
  }
}

document.querySelector("#previous-week").addEventListener("click", () => {
  weekOffset -= 1;
  renderWeek();
});

document.querySelector("#current-week").addEventListener("click", () => {
  weekOffset = 0;
  renderWeek();
});

document.querySelector("#next-week").addEventListener("click", () => {
  weekOffset += 1;
  renderWeek();
});

renderWeek();
checkConnection();
