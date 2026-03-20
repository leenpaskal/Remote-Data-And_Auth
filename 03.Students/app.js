const BASE_URI = `http://localhost:3030/jsonstore/collections/students`;
const form = document.getElementById("form");
const tbody = document.querySelector("tbody");

form.addEventListener("submit", onSubmit);

loadStudents();

async function loadStudents() {
  tbody.innerHTML = "";

  const res = await fetch(BASE_URI);
  const data = await res.json();

  Object.values(data).forEach(s => {
    const tr = document.createElement("tr");

    const tdFirst = document.createElement("td");
    tdFirst.textContent = s.firstName;

    const tdLast = document.createElement("td");
    tdLast.textContent = s.lastName;

    const tdNum = document.createElement("td");
    tdNum.textContent = s.facultyNumber;

    const tdGrade = document.createElement("td");
    tdGrade.textContent = s.grade;

    tr.appendChild(tdFirst);
    tr.appendChild(tdLast);
    tr.appendChild(tdNum);
    tr.appendChild(tdGrade);

    tbody.appendChild(tr);
  });
}

async function onSubmit(event) {
  event.preventDefault();

  const formData = new FormData(event.target);

  const student = {
    firstName: formData.get("firstName").trim(),
    lastName: formData.get("lastName").trim(),
    facultyNumber: formData.get("facultyNumber").trim(),
    grade: formData.get("grade").trim(),
  };

  if (!student.firstName || !student.lastName || !student.facultyNumber || !student.grade) {
    return;
  }

  const postRes = await fetch(BASE_URI, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });

  if (!postRes.ok) {
    throw new Error(`HTTP ${postRes.status}`);
  }

  event.target.reset();

  await loadStudents();
}