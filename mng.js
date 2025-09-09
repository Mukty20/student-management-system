
let editingIndex = null;

function addStudent() {
  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value.trim();
  const grade = document.getElementById("grade").value.trim();

  if (!name || !age || !grade) {
    alert("Please fill all fields!");
    return;
  }

  const studentList = document.getElementById("studentList");

  if (editingIndex !== null) {
    const li = studentList.children[editingIndex];
    li.querySelector(".student-info").innerHTML = ` Name:${name}<br> Age:${age}<br> Grade:${grade}`;
    editingIndex = null;
  } else {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="student-info"> Name:${name}<br> Age:${age}<br> Grade:${grade}</span>
      <button class="edit-btn" onclick="editStudent(this)">Edit</button>
      <button class="delete-btn" onclick="deleteStudent(this)">Delete</button>
    `;
    studentList.appendChild(li);
  }

  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("grade").value = "";
}

function editStudent(button) {
  const li = button.parentElement;
  const info = li.querySelector(".student-info").innerHTML;
  const nameMatch = info.match(/Name:(.*?)<br>/);
  const ageMatch = info.match(/Age:(.*?)<br>/);
  const gradeMatch = info.match(/Grade:(.*)/);
  document.getElementById("name").value = nameMatch ? nameMatch[1].trim() : "";
  document.getElementById("age").value = ageMatch ? ageMatch[1].trim() : "";
  document.getElementById("grade").value = gradeMatch ? gradeMatch[1].trim() : "";
  editingIndex = Array.from(li.parentElement.children).indexOf(li);
}

function deleteStudent(button) {
  const li = button.parentElement;
  li.remove();
  editingIndex = null;
}

