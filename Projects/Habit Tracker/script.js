const habitForm = document.getElementById("habitForm");
const habitInput = document.getElementById("habitInput");
const habitList = document.getElementById("habitList");

let habits = JSON.parse(localStorage.getItem("habits") || "[]");

function saveHabits() {
  localStorage.setItem("habits", JSON.stringify(habits));
}

function renderHabits() {
  habitList.innerHTML = "";

  habits.forEach((habit, index) => {
    const item = document.createElement("li");
    item.className = habit.completed ? "completed" : "";

    item.innerHTML = `
      <span>${habit.name}</span>
      <button type="button" data-index="${index}">${habit.completed ? "Undo" : "Done"}</button>
    `;

    habitList.appendChild(item);
  });
}

habitForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = habitInput.value.trim();

  if (!name) return;

  habits.push({
    name,
    completed: false
  });

  habitInput.value = "";
  saveHabits();
  renderHabits();
});

habitList.addEventListener("click", function (event) {
  const index = Number(event.target.dataset.index);

  if (Number.isNaN(index)) return;

  habits[index].completed = !habits[index].completed;
  saveHabits();
  renderHabits();
});

renderHabits();