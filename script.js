const students = [
    {
        name: "Othmane",
        age: 25
    },
    {
        name: "Sara",
        age: 22
    },
    {
        name: "Yassine",
        age: 24
    }
];
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("search");
const studentList = document.getElementById("studentList");
function displayStudents(list = students) {
    studentList.innerHTML = "";

    list.forEach((student) => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = `${student.name} - ${student.age} ans`;
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Supprimer";
        deleteBtn.classList.add("deleteBtn");
        deleteBtn.addEventListener("click", () => {
            const index = students.indexOf(student);

            if (index !== -1) {
                students.splice(index, 1);
            }

            displayStudents();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);

        studentList.appendChild(li);
    });
}
addBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const age = Number(ageInput.value);
    if (name === "" || ageInput.value.trim() === "") {
        alert("Veuillez remplir tous les champs !");
        return;
    }
    if (age <= 0 || !Number.isInteger(age)) {
        alert("Veuillez saisir un âge valide !");
        return;
    }
    const newStudent = {
        name: name,
        age: age
    };
    students.push(newStudent);
    nameInput.value = "";
    ageInput.value = "";
    displayStudents();
});
searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.toLowerCase().trim();
    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(searchValue)
    );
    displayStudents(filteredStudents);
});
displayStudents();