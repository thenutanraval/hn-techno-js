// Practical 13 : List + Dictionary

// Store data of 10 students

const students = [
    {id:1, name:"Nutan",marks:85},
    {id:2, name:"Amit", marks:72},
    {id:3, name:"Neha", marks:91},
    {id:4, name:"Priya", marks:65},
    {id:5, name:"Karan", marks:48},
    {id:6, name:"Riya", marks:88},
    {id:7, name:"Vijay", marks:54},
    {id:8, name:"Pooja", marks:97},
    {id:9, name:"Rohan", marks:39},
    {id:10, name:"Meera", marks:76}
];

let total = 0;
let highest = students[0];
let lowest = students[0];
let pass = 0;
let fail = 0;

// Process Student Data
for(let student of students) {

    total += student.marks;

    if(student.marks > highest.marks) {
        highest = student;
    }

    if(student.marks < lowest.marks) {
        lowest = student;
    }

    if(student.marks >= 35) {
        pass++;
    } else{
        fail;
    }
}


// Calculate Average
const average = total / students.length;

// Display Result
// const average = total / student.length;

// Display Result
console.log("==== Student Report ====");

console.log("Topper :", highest.name, "-", highest.marks);
console.log("Lowest Scorer :", lowest.name, "-", lowest.marks);
console.log("Average Marks :", average.toFixed(2));
console.log("Pass Count :", pass);
console.log("Fail Count", fail);