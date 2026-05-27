const form = document.getElementById("empform");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const { name, email, doj, department, role, salary } = form.elements;
    const gender = form.querySelector('input[name="gender"]:checked')?.value ?? "";
    const employee = {
        name: name.value,
        email: email.value,
        doj: doj.value,
        department: department.value,   
        role: role.value,
        gender,
        salary: salary.value
    };
    const existingData = JSON.parse(localStorage.getItem("employees")) ?? [];
    const updatedData = [...existingData, employee];
    localStorage.setItem("employees", JSON.stringify(updatedData));
    window.location.href = "dashboard.html";
});