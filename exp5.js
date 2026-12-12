const enrollments = [
    {
        studentName: "varun",
        rollNumber: "S01",
        courseName: "JavaScript",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Priya",
        rollNumber: "S02",
        courseName: "React JS",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Kumar",
        rollNumber: "S03",
        courseName: "JavaScript",
        department: "CSE",
        status: "Pending"
    },
    {
        studentName: "Divya",
        rollNumber: "S04",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    },
    {
        studentName: "Ravi",
        rollNumber: "S05",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    },
    {
        studentName: "Sita",
        rollNumber: "S06",
        courseName: "JavaScript",
        department: "ECE",
        status: "Enrolled"
    }
];



function displayData() {

    let dept = document.getElementById("department").value;

    let filteredStudents = enrollments.filter(student =>
        dept === "All" || student.department === dept
    );



    let records = "";

    filteredStudents.forEach(student => {
        records += `
            <p>
                Name: ${student.studentName} |
                Roll Number: ${student.rollNumber} |
                Course: ${student.courseName} |
                Department: ${student.department} |
                Status: ${student.status}
            </p>
        `;
    });

    document.getElementById("students").innerHTML = records;

    let jsStudents = filteredStudents
        .filter(student => student.courseName === "JavaScript")
        .map(student => student.studentName);

    document.getElementById("names").innerHTML =
        filteredStudents.map(student => student.studentName).join(", ");

    document.getElementById("jsStudents").innerHTML =
        jsStudents.join(", ");

   

    let total = filteredStudents
        .filter(student => student.courseName === "JavaScript")
        .reduce((count, student) => {
            return student.status === "Enrolled" ? count + 1 : count;
        }, 0);

    document.getElementById("total").innerHTML =
        "Total Enrolled in JavaScript: " + total;
}



displayData();
