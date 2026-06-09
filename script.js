let students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents() {
    let list = document.getElementById("studentList");
    list.innerHTML = "";

    students.forEach((student, index) => {
        list.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.course}</td>
            <td>
                <button onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        </tr>`;
    });

    localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {
    let name = document.getElementById("name").value;
    let course = document.getElementById("course").value;

    if(name === "" || course === ""){
        alert("Fill all fields");
        return;
    }

    students.push({name, course});

    document.getElementById("name").value = "";
    document.getElementById("course").value = "";

    displayStudents();
}

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
}

displayStudents();

function searchStudent() {
    let searchValue =
    document.getElementById("search")
    .value.toLowerCase();

    let rows =
    document.querySelectorAll("#studentList tr");

    rows.forEach(row => {
        let name =
        row.children[0].textContent
        .toLowerCase();

        if(name.includes(searchValue)){
            row.style.display = "";
        }
        else{
            row.style.display = "none";
        }
    });
}

