// Practical 16 : CSV File Handling

const fs = require("fs");

// Read CSV File
const data = fs.readFileSync("students.csv", "utf8");

console.log("=====CSV File Data =====");
console.log(data);

// Convert CSV into Array
const rows = data.trim().split("\n");
console.log("\n=====Student Records =====");

for(let i=1; i<rows.length; i++) {

    const columns = rows[i].split(",");

    console.log("ID :", columns[0]);
    console.log("Name :", columns[1]);
    console.log("Department :", columns[2]);
    console.log("Marks :", columns[3]);
    console.log("-------------------");
}