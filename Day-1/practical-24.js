// Practical 24: Result Dashboard System

// Part-1 => Step-1 : Student Result Data
let students = [
    {
        id: 1,
        name: "Nutankumar Govindbhai Raval",
        marks: 450,
        total: 500
    },

    {
        id: 2,
        name: "Akhil Jashavantbhai Prajapati",
        marks: 380,
        total: 500
    },

    {
        id: 3,
        name: "Prem Bhaveshbhai Patel",
        marks: 295,
        total: 500
    },
];


// Steo-2 : Display Results
function displayResults() {

    console.log("\n===== Student Reslts =====");

    for(let student of students) {

        console.log(
            "ID :", student.id,
            "| Name :", student.name,
            "| Marks :", student.marks,
            "| Total :", student.total
        );

    }

}

// Step-3: Add student result
function addStudent(id, name, marks, total) {

    students.push({
        id,
        name,
        marks,
        total
    });

    console.log("\nStudent Result Added Successfully.");

}


// Step-4: Search Student

function searchStudent(name) {

    let student = students.find(
        s => s.name.toLowerCase() === name.toLowerCase()
    );

    if(student) {

        console.log("\n===== Student Found =====");
        console.log(student);

    } else {

        console.log("\nStudent Not Found.");

    }

}


// Function call
displayResults();
addStudent(4, "Shweta j Raval", 420, 500);
searchStudent("Nutankumar");
searchStudent("Nutankumar Govindbhai Rava");
searchStudent("Nutankumar Govindbhai Raval");
displayResults();


// Part =>2 :Step-5 : Calculate Percentage
function calculatePercentage(student) {

    return ((student.marks / student.total) * 100).toFixed(2);

}

// Step 6: Grade Function
function getGrade(percentage) {

    if(percentage >= 90) {
        return "A+";
    } else if(percentage >= 80){
        return "A";
    } else if(percentage >= 70){
        return "B";
    } else if(percentage >= 60){
        return "C";
    } else if(percentage >= 35) {
        return "D";
    } else {
        return "Fail";
    }

}


// Step-7 : Show Topper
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


// Step-8 : Result Dashboard
function resultDashboard() {

    console.log("\n===== Result Dashboard =====");

    for(let student of students) {

        let percentage = calculatePercentage(student);
        let grade = getGrade(percentage);

        console.log(
            "Name :", student.name,
            "| Percentage :", percentage + "%",
            "| Grade :", grade
        );
    }
}


// function call
resultDashboard();
showTopper();
