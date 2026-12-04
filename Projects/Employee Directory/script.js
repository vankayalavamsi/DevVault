// Initial employee data
const employees = [
    { id: 1, name: "Alice", role: "Designer" },
    { id: 2, name: "Ben", role: "Developer" },
    { id: 3, name: "Carla", role: "Manager" },
    { id: 4, name: "David", role: "Developer" }
];

// HTML Elements
const searchInput = document.getElementById("searchInput");
const roleFilter = document.getElementById("roleFilter");
const sortFilter = document.getElementById("sortFilter");
const tableBody = document.getElementById("tableBody");

const totalEmployees = document.getElementById("totalEmployees");
const developerCount = document.getElementById("developerCount");
const designerCount = document.getElementById("designerCount");
const managerCount = document.getElementById("managerCount");

const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");

const employeeModal = document.getElementById("employeeModal");
const addEmployeeBtn = document.getElementById("addEmployeeBtn");
const closeModal = document.getElementById("closeModal");
const employeeForm = document.getElementById("employeeForm");

const employeeName = document.getElementById("employeeName");
const employeeRole = document.getElementById("employeeRole");


// Render employee table
function renderRows() {

    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedRole = roleFilter.value;
    const selectedSort = sortFilter.value;

    let filtered = employees.filter(employee => {

        const matchesSearch =
            employee.name.toLowerCase().includes(searchValue);

        const matchesRole =
            selectedRole === "all" ||
            employee.role === selectedRole;

        return matchesSearch && matchesRole;

    });

    // Sorting
    if (selectedSort === "az") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (selectedSort === "za") {
        filtered.sort((a, b) => b.name.localeCompare(a.name));
    }

    // Clear existing rows
    tableBody.replaceChildren();

    // Create rows safely
    filtered.forEach(employee => {

        const row = document.createElement("tr");

        const employeeCell = document.createElement("td");

        const employeeInfo = document.createElement("div");
        employeeInfo.className = "employee-info";

        const avatar = document.createElement("div");
        avatar.className = "employee-avatar";
        avatar.textContent = employee.name.charAt(0).toUpperCase();

        const name = document.createElement("span");
        name.className = "employee-name";
        name.textContent = employee.name;

        employeeInfo.append(avatar, name);
        employeeCell.appendChild(employeeInfo);

        const roleCell = document.createElement("td");

        const roleBadge = document.createElement("span");
        roleBadge.className =
            `role-badge role-${employee.role.toLowerCase()}`;

        roleBadge.textContent = employee.role;
        roleCell.appendChild(roleBadge);

        const statusCell = document.createElement("td");

        const status = document.createElement("span");
        status.className = "status";
        status.textContent = "Active";

        statusCell.appendChild(status);

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteEmployee(employee.id);
        });

        actionCell.appendChild(deleteButton);

        row.append(
            employeeCell,
            roleCell,
            statusCell,
            actionCell
        );

        tableBody.appendChild(row);

    });

    // Empty state
    emptyMessage.classList.toggle("hidden", filtered.length !== 0);

    // Result count
    resultCount.textContent =
        `Showing ${filtered.length} of ${employees.length} employees`;

    updateStatistics();

}


// Update employee statistics
function updateStatistics() {

    totalEmployees.textContent = employees.length;

    developerCount.textContent =
        employees.filter(e => e.role === "Developer").length;

    designerCount.textContent =
        employees.filter(e => e.role === "Designer").length;

    managerCount.textContent =
        employees.filter(e => e.role === "Manager").length;

}


// Search functionality
searchInput.addEventListener("input", renderRows);


// Role filter
roleFilter.addEventListener("change", renderRows);


// Sort functionality
sortFilter.addEventListener("change", renderRows);


// Open modal
addEmployeeBtn.addEventListener("click", () => {

    employeeModal.classList.remove("hidden");
    employeeName.focus();

});


// Close modal
closeModal.addEventListener("click", () => {

    employeeModal.classList.add("hidden");

});


// Close modal when clicking outside
employeeModal.addEventListener("click", event => {

    if (event.target === employeeModal) {
        employeeModal.classList.add("hidden");
    }

});


// Add new employee
employeeForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = employeeName.value.trim();
    const role = employeeRole.value;

    if (name.length < 2 || !role) {
        alert("Please enter a valid name and select a role.");
        return;
    }

    const newEmployee = {
        id: Date.now(),
        name: name,
        role: role
    };

    employees.push(newEmployee);

    employeeForm.reset();
    employeeModal.classList.add("hidden");

    // Reset filters to show the new employee
    searchInput.value = "";
    roleFilter.value = "all";
    sortFilter.value = "default";

    renderRows();

});


// Delete employee
function deleteEmployee(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    const index = employees.findIndex(employee => employee.id === id);

    if (index !== -1) {
        employees.splice(index, 1);
        renderRows();
    }

}


// Initial render
renderRows();