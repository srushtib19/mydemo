
const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");

// Display students
async function loadStudents() {
    try {
        const response = await fetch("/api/students");

        if (!response.ok) {
            throw new Error("Unable to load students");
        }

        const students = await response.json();

        studentList.replaceChildren();

        students.forEach(student => {
            const row = document.createElement("tr");

            [student.id, student.name, student.email, student.course]
                .forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    row.appendChild(cell);
                });

            const actionCell = document.createElement("td");
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", () => {
                deleteStudent(student.id);
            });

            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);

            studentList.appendChild(row);
        });

    } catch (error) {
        message.textContent = error.message;
    }
}

// Add student
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value
    };

    try {
        const response = await fetch("/api/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to add student");
        }

        message.textContent = "Student added successfully!";
        form.reset();

        await loadStudents();

    } catch (error) {
        message.textContent = error.message;
    }
});

// Delete student
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        const response = await fetch(`/api/students/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to delete student");
        }

        message.textContent = "Student deleted successfully!";
        await loadStudents();

    } catch (error) {
        message.textContent = error.message;
    }
}

// Load records when page opens
loadStudents();

