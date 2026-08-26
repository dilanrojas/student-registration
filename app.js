const STORAGE_KEY = "students";

const getStudents = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === null ? [] : JSON.parse(stored);
};

const saveStudents = (students) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
};

const seedStudents = () => {
  if (localStorage.getItem(STORAGE_KEY) !== null) return;

  const samples = [
    { id: "C5J271", name: "Dilan Rojas Vargas", email: "dilan.rojasvargas@ucr.ac.cr", program: "Informática Empresarial", age: 20 },
    { id: "C4MA98", name: "Josué Ramírez Céspedes", email: "josue.ramirez.cespedes@ucr.ac.cr", program: "Informática Empresarial", age: 89 },
    { id: "C3OZ8D", name: "Christian Nodal", email: "christian.nodal@spotify.com", program: "Rancheras", age: 28 },
    { id: "C5LZK8", name: "Diego Andrés Solís", email: "diego.solis@ucr.ac.cr", program: "Trabajo Social", age: 19 },
    { id: "C2QA90", name: "Carmen Isabel Vargas", email: "carmen.vargas@ucr.ac.cr", program: "Recurso Hídrico", age: 18 }
  ];

  saveStudents(samples);
};

const setupStudentForm = () => {
  const form = document.getElementById("studentForm");
  if (!form) return;

  const idInput = document.getElementById("id");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const programInput = document.getElementById("program");
  const ageInput = document.getElementById("age");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const id = idInput.value.trim();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const program = programInput.value;
    const age = parseInt(ageInput.value, 10);

    if (isNaN(age) || age < 15 || age > 100) {
      alert("La edad debe ser un número entre 15 y 100.");
      return;
    }

    const students = getStudents();
    const isDuplicate = students.some((student) => student.id === id);
    if (isDuplicate) {
      alert("Ya existe un estudiante con esta identificación.");
      return;
    }

    const student = { id, name, email, program, age };

    students.push(student);
    saveStudents(students);

    alert("Estudiante registrado correctamente.");

    form.reset();
    window.location.href = "index.html";
  });
};

const updateCounter = () => {
  const counter = document.getElementById("student-counter");
  if (counter) {
    counter.textContent = `Total de estudiantes: ${getStudents().length}`;
  }
};

const emptyState = () => {
  const emptyRow = document.createElement("tr");
  const emptyCell = document.createElement("td");
  emptyCell.colSpan = 6;
  emptyCell.className = "empty-message";
  emptyCell.textContent = "No hay estudiantes registrados.";
  emptyRow.appendChild(emptyCell);
  return emptyRow;
}

const renderStudents = (students) => {
  const tbody = document.getElementById("student-list");
  if (!tbody) return;

  tbody.innerHTML = "";

  if (students.length === 0) {
    const emptyRow = emptyState();
    tbody.appendChild(emptyRow);
  } else {
    students.forEach((student) => {
      const row = document.createElement("tr");

      const idCell = document.createElement("td");
      idCell.textContent = student.id;

      const nameCell = document.createElement("td");
      nameCell.textContent = student.name;

      const emailCell = document.createElement("td");
      emailCell.textContent = student.email;

      const programCell = document.createElement("td");
      programCell.textContent = student.program;

      const ageCell = document.createElement("td");
      ageCell.textContent = student.age;

      const actionsCell = document.createElement("td");
      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "delete-button";
      deleteButton.textContent = "Eliminar";
      deleteButton.addEventListener("click", () => deleteStudent(student.id));
      actionsCell.appendChild(deleteButton);

      row.append(idCell, nameCell, emailCell, programCell, ageCell, actionsCell);
      tbody.appendChild(row);
    });
  }
};

const deleteStudent = (id) => {
  const students = getStudents();
  const updatedStudents = students.filter((student) => student.id !== id);
  saveStudents(updatedStudents);
  applyFilters();
};

const getSearchTerm = () => {
  const searchInput = document.getElementById("search");
  return searchInput ? searchInput.value.toLowerCase().trim() : "";
};

const applyFilters = () => {
  const term = getSearchTerm();
  const allStudents = getStudents();
  const filtered = term
    ? allStudents.filter((student) => student.name.toLowerCase().includes(term))
    : allStudents;
  renderStudents(filtered);
  updateCounter();
};

const setupSearch = () => {
  const searchInput = document.getElementById("search");
  if (!searchInput) return;
  searchInput.addEventListener("input", applyFilters);
};

const init = () => {
  seedStudents();
  setupStudentForm();
  setupSearch();
  applyFilters();
};

document.addEventListener("DOMContentLoaded", init);
