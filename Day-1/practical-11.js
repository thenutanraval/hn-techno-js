// Practical 11 : List Operations


const marks = [55, 78, 90, 67, 45, 99, 81];

console.log("Marks :", marks);

// Highest Marks
console.log("Highest :", Math.max(...marks));

// Lowest Marks
console.log("Lowest :", Math.min(...marks));

// Average Marks
let sum = 0;

for(let marks of marks) {
    sum += mark;
}

const average = sum / marks.length;
console.log("Average :",  average.toFixed(2));


// Ascending Order
const ascending = [...marks].sort((a, b) => a - b);
console.log("Ascending :", ascending);


// Descending Order
const descending = [...marks].sort((a, b) => b - a);
console.log("Descending :", descending);


// Pass /Fail Count
let pass = 0;
let fail = 0;

for (let mark of marks) {

    if(mark >= 35) {
        pass++;
    } else {
        fail++;
    }
}

console.log("Pass Count :", pass);
console.log("Fail Count :", fail);