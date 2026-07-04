// Practical 15 :

const fs = require("fs");

// Write Data
fs.writeFileSync("Students.txt", "1. Nutan - Math - 85\n");
console.log("Data Written Successfully!");


// Append Data
fs.appendFileSync("Students.txt","2. Amit - Science - 72\n");
console.log("New Data Append!");


// Read Data
const data = fs.readFileSync("Students.txt", "utf8");

console.log("\n===== Student Data =====");
console.log(data);