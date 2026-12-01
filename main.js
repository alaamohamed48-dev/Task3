let studentsList = [];

class Student {

    #grades;
    #attendance;

    constructor(name, grades, attendance) {
        this.name = name;
        this.grades = grades;
        this.attendance = attendance;
    }


    set grades(value) {

        if (!Array.isArray(value) || value.length !== 3) {
            throw new Error("Please enter all three grades.");
        }

        for (let grade of value) {

            if (grade.trim() === "" || !Number.isFinite(Number(grade))) {
                throw new Error("Grades cannot be empty.");
            }

            if (Number(grade) < 0 || Number(grade) > 100) {
                throw new Error("Grades must be between 0 and 100.");
            }
        }

        this.#grades = value.map(Number);
    }

    
    get grades() {
        return [...this.#grades];
    }

    
    set attendance(value) {

        if (value.trim() === "" || !Number.isFinite(Number(value))) {
            throw new Error("Attendance cannot be empty.");
        }

        if (Number(value) < 0 || Number(value) > 100) {
            throw new Error("Attendance must be between 0 and 100.");
        }

        this.#attendance = Number(value);
    }

    
    get attendance() {
        return this.#attendance;
    }

    
    getAverage() {
        return this.#grades.reduce((sum, grade) => sum + grade, 0) / 3;
    }
}


const studentName = document.getElementById("studentName");

const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");

const attendance = document.getElementById("attendance");

const addStudentButton = document.getElementById("addStudent");
const mercyButton = document.getElementById("mercyCommittee");

const errorMessage = document.getElementById("errorMessage");

const studentsListDiv = document.getElementById("studentsList");
const finalReport = document.getElementById("finalReport");


addStudentButton.onclick = function () {

    try {

        let name = studentName.value.trim();

        if (name === "") {
            throw new Error("Please enter student name.");
        }

        let grades = [
            grade1.value,
            grade2.value,
            grade3.value
        ];

        let studentAttendance = attendance.value;

        let student = new Student(name, grades, studentAttendance);

        studentsList.push(student);

        let studentItem = document.createElement("p");

        studentItem.textContent =
            `${student.name} - Average: ${student.getAverage().toFixed(2)}`;

        studentsListDiv.appendChild(studentItem);

        errorMessage.style.display = "none";

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    }

    catch (error) {

        errorMessage.textContent = error.message;

        errorMessage.style.display = "block";

    }

};


mercyButton.onclick = function () {

    let strugglingStudents = studentsList.filter(student => {

        let average = student.getAverage();

        return average >= 40 && average <= 49;

    });


    let updatedStudents = strugglingStudents.map(student => {

        return {
            name: student.name,
            newAverage: student.getAverage() + 5
        };

    });


    let totalAverage = updatedStudents.reduce((sum, student) => {

        return sum + student.newAverage;

    }, 0);


    let generalAverage = 0;

    if (updatedStudents.length > 0) {

        generalAverage = totalAverage / updatedStudents.length;

    }


    
    if (updatedStudents.length === 0) {

        finalReport.innerHTML = `
            <p>No struggling students found.</p>
            <p>Number of students: 0</p>
        `;

    }

    else {

        let studentsNames = updatedStudents.map(student => {

            return `<li>${student.name} - New Average: ${student.newAverage.toFixed(2)}</li>`;

        }).join("");

        finalReport.innerHTML = `

            <h4>Mercy Committee Report</h4>

            <p>Number of struggling students:
            ${updatedStudents.length}</p>

            <h5>Students Names:</h5>

            <ul>
                ${studentsNames}
            </ul>

            <p>General Average After Mercy:
            ${generalAverage.toFixed(2)}</p>

        `;

    }

};