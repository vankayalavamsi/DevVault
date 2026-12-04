const plannerForm = document.getElementById("plannerForm");
const activityInput = document.getElementById("activityInput");
const timeInput = document.getElementById("timeInput");
const planList = document.getElementById("planList");

let plans = JSON.parse(localStorage.getItem("dailyPlans") || "[]");

function savePlans() {
  localStorage.setItem("dailyPlans", JSON.stringify(plans));
}

function renderPlans() {
  planList.innerHTML = "";

  plans.forEach((plan, index) => {
    const item = document.createElement("li");
    item.className = plan.completed ? "completed" : "";

    item.innerHTML = `
      <span>${plan.time || "Any time"} - ${plan.activity}</span>
      <div>
        <button type="button" data-action="toggle" data-index="${index}">${plan.completed ? "Undo" : "Done"}</button>
        <button type="button" data-action="delete" data-index="${index}">Delete</button>
      </div>
    `;

    planList.appendChild(item);
  });
}

plannerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const activity = activityInput.value.trim();
  const time = timeInput.value;

  if (!activity) {
    return;
  }

  plans.push({
    activity,
    time,
    completed: false
  });

  activityInput.value = "";
  timeInput.value = "";

  savePlans();
  renderPlans();
});

planList.addEventListener("click", function (event) {
  const action = event.target.dataset.action;
  const index = Number(event.target.dataset.index);

  if (action === "toggle") {
    plans[index].completed = !plans[index].completed;
  }

  if (action === "delete") {
    plans.splice(index, 1);
  }

  savePlans();
  renderPlans();
});

renderPlans();