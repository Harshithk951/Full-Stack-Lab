const students = [
  { id: 1, name: "Harshith", age: 20, course: "Computer Science" },
  { id: 2, name: "Karthik", age: 22, course: "Mathematics" },
  { id: 3, name: "Gopi", age: 21, course: "Physics" },
  { id: 4, name: "Saiteja", age: 23, course: "Chemistry" }
];
const listDiv = document.getElementById("student-list");

students.forEach(student => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h3>${student.name}</h3>
    <p><strong>ID:</strong> ${student.id}</p>
    <p><strong>Age:</strong> ${student.age}</p>
    <p><strong>Course:</strong> ${student.course}</p>
  `;

  listDiv.appendChild(card);
});