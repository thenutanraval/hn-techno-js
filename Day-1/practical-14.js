// Practical 14 : Performance Analysis System

// Student Data
let students = [
    {id: 1, name: "Nutan", subject: "Math", marks: 85},
    {id: 2, name: "Amit", subject: "Science", marks: 72},
    {id: 3, name: "Neha", subject: "Math", marks: 95},
    {id: 4, name: "Pooja", subject: "English", marks: 88}
];

// Display Students
function displayStudents(){
    console.log("\n ===== Student Details =====");

    for (let student of students) {
        console.log(
            student.id,
            student.name,
            student.subject,
            student.marks
        );
    }
}

// Search Student
function searchStudent(name) {
    const student = students.find(s => s.name === name);

    if(student) {
        console.log("\nStudent Found :");
        console.log(student);
    } else {
        console.log("\nStudent Not Found");
    }
}

// Find Topper
function findTopper() {
    let topper = students[0];

    for(let student of students) {
        if(student.marks > topper.marks) {
            topper = student;
        }
    }

    console.log("\nTopper");
    console.log(topper);
}


// Run Functions
displayStudents();
searchStudent("Neha");
findTopper();