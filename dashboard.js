const tableBody = document.getElementById("tableBody");
const employees = JSON.parse(localStorage.getItem("employees")) ?? [];

employees.forEach((emp, index) => {
    const { name, email, doj, department, role, gender, salary } = emp;
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${name}</td>
        <td>${email}</td>
        <td>${doj}</td>
        <td>${department}</td>
        <td>${role}</td>
        <td>${gender}</td>
        <td>${salary}</td>
        <td><button class="delete-btn" onclick="deleteEmployee(${index})">Delete</button></td>
    `;
    tableBody.appendChild(row);
});
const deleteEmployee = (index) => {
    const a=confirm("Are you sure you want to delete this employee?");
    console.log(a)
    if (a) {
        employees.splice(index, 1);
        localStorage.setItem("employees", JSON.stringify(employees));
        window.location.reload();
    }
};
window.deleteEmployee = deleteEmployee;
const addEmployeeBtn = document.getElementById("addemployeesbtn");
addEmployeeBtn?.addEventListener("click", () => {
    window.location.href = "index.html";
});
