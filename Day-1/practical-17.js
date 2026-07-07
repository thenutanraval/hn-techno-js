// Pracctical 17 : Advanced Student Management System


// First ready of student data
let students = [
    {id: 1, name: "Nutan", subject: "Math", marks: 85},
    {id: 2, name: "Amit", subject: "Science", marks: 72},
    {id: 2, name: "Neha", subject: "English", marks: 95},
];


// Add student function
function addStudent(id, name, subject, marks) {
    students.push({
        id,
        name,
        subject,
        marks
    });

    console.log("\nStudent Added Successfully!");
}

// Display function
function displayStudents() {

    console.log("\n===== Student List =====");

    for(let student of students) {

        console.log(
            student.id,
            student.name,
            student.subject,
            student.marks
        );
    }
}


// For the testing
displayStudents();

addStudent(4, "Shweta", "CA", 85);
addStudent(5, "Manasi", "Physics", 88);

displayStudents();

// Search student
function searchStudent(name) {

    const student = students.find(
        student => student.name.toLowerCase() === name.toLowerCase()
    );


    if(student) {
        console.log("\nStudent Found");
        console.log(student);
    } else {
        console.log("\nStudent Not Found");
    }
}



// Update Student
function updateStudent(id, newMarks) {

    const student = students.find(student => student.id === id);

    if(student) {

        student.marks = newMarks;

        console.log("Student Updated Successfully!");

    } else {

        console.log("Student Not Found");
    }
}


// Delete Student
function deleteStudent(id) {

    const index = students.findIndex(student => student.id === id);

    if(index !== -1) {

        students.splice(index, 1);

        console.log("\nStudent Deleted Successfully!");

    } else {

        console.log("Student Not Found");
    }

}


// Now, for the Testing

displayStudents();
searchStudent("Neha");
updateStudent(2, 90);
deleteStudent(1);
displayStudents();


// Part-3 :
// Topper function
function showTopper() {

    let topper = students[0];

    for(let student of students) {

        if(student.marks > topper.marks) {
            topper = student;
        }
    }

    console.log("\n===== Topper =====");
    console.log(topper);

}

// Avewrage Marks
function averageMarks() {

    let total = 0;

    for (let student of students) {
        total += student.marks;
    }

    let average = total / students.length;

    console.log("\nAverage Marks :", 
average.toFixed(2));

}


// Menu
console.log("\n========== MENU ==========");
console.log("1. Display Students");
console.log("2. Search Student");
console.log("3. Update Student");
console.log("4. Delete Student");
console.log("5. Show Topper");
console.log("6. Average Marks");


// functin call => Testing

displayStudents();
showTopper();
averageMarks();
searchStudent("Amit");
updateStudent(2, 91);
deleteStudent(3);
displayStudents();

