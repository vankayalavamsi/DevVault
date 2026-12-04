// Navigation
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page-section");
const pageTitle = document.getElementById("pageTitle");

const pageNames = {
  dashboard: "Dashboard",
  courses: "My Courses",
  grades: "Grades",
  assignments: "Assignments",
  schedule: "Schedule"
};

function showPage(pageId) {
  const targetPage = document.getElementById(pageId);

  if (!targetPage) return;

  pages.forEach(page => {
    page.classList.toggle("active", page.id === pageId);
  });

  navLinks.forEach(link => {
    link.classList.toggle("active", link.dataset.page === pageId);
  });

  pageTitle.textContent = pageNames[pageId] || "Dashboard";

  document.getElementById("sidebar").classList.remove("open");

  window.location.hash = pageId;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Sidebar links
navLinks.forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    showPage(link.dataset.page);
  });
});

// Handle page links and initial URL
function loadPageFromHash() {
  const pageId = window.location.hash.replace("#", "") || "dashboard";

  showPage(pageNames[pageId] ? pageId : "dashboard");
}

window.addEventListener("hashchange", loadPageFromHash);
loadPageFromHash();


// Mobile Sidebar
const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");

menuBtn.addEventListener("click", event => {
  event.stopPropagation();
  sidebar.classList.toggle("open");
});

document.addEventListener("click", event => {
  if (
    sidebar.classList.contains("open") &&
    !sidebar.contains(event.target) &&
    !menuBtn.contains(event.target)
  ) {
    sidebar.classList.remove("open");
  }
});


// Current Date
const currentDate = document.getElementById("currentDate");

function updateDate() {
  const today = new Date();

  currentDate.textContent = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

updateDate();


// Explore Courses Button
document.getElementById("exploreCoursesBtn").addEventListener("click", () => {
  showPage("courses");
});


// Assignment Completion
const assignmentList = document.getElementById("assignmentList");

assignmentList.addEventListener("click", event => {
  const button = event.target.closest(".submit-assignment");

  if (!button) return;

  const assignment = button.closest(".assignment-item");
  const status = assignment.querySelector(".assignment-status");

  if (button.classList.contains("done")) {
    button.textContent = "Mark Done";
    button.classList.remove("done");

    status.textContent = "Pending";
    status.classList.remove("completed");
    status.classList.add("pending");
  } else {
    button.textContent = "Completed ✓";
    button.classList.add("done");

    status.textContent = "Completed";
    status.classList.remove("pending");
    status.classList.add("completed");
  }

  updateAssignmentCount();
});

// Update pending assignment count
function updateAssignmentCount() {
  const pendingCount = assignmentList.querySelectorAll(
    ".assignment-status.pending"
  ).length;

  const navCount = document.querySelector(".nav-count");

  navCount.textContent = pendingCount;
  navCount.style.display = pendingCount === 0 ? "none" : "inline-block";
}

updateAssignmentCount();


// Notifications
const notificationBtn = document.getElementById("notificationBtn");
const notificationPopup = document.getElementById("notificationPopup");

notificationBtn.addEventListener("click", event => {
  event.stopPropagation();
  notificationPopup.classList.toggle("show");
});

document.addEventListener("click", event => {
  if (
    !notificationPopup.contains(event.target) &&
    !notificationBtn.contains(event.target)
  ) {
    notificationPopup.classList.remove("show");
  }
});


// Support Modal
const supportModal = document.getElementById("supportModal");

function closeSupportModal() {
  supportModal.classList.remove("show");
}

document.getElementById("helpBtn").addEventListener("click", () => {
  supportModal.classList.add("show");
});

document.getElementById("closeSupport").addEventListener(
  "click",
  closeSupportModal
);

document.getElementById("supportOkay").addEventListener(
  "click",
  closeSupportModal
);

supportModal.addEventListener("click", event => {
  if (event.target === supportModal) {
    closeSupportModal();
  }
});


// Sign Out Demo
document.getElementById("logoutBtn").addEventListener("click", () => {
  const confirmLogout = confirm("Are you sure you want to sign out?");

  if (confirmLogout) {
    alert("This is a demo portal. No actual login session is connected.");
  }
});


// Demo Course Buttons
document.querySelectorAll(".continue-btn").forEach(button => {
  button.addEventListener("click", () => {
    const courseName = button
      .closest(".course-card")
      .querySelector("h3").textContent;

    alert(`Opening ${courseName}...\n\nCourse lessons are demo content.`);
  });
});