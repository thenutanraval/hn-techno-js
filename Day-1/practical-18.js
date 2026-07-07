// Practical 18 : Employee Payroll System


// Employee Data
let employees = [
    {
        id:1,
        name: "Nutan",
        Course: "B-Tech",
        department: "IT",
        branch: "Mahesana",
        basic: 30000,
        bonus: 5000
    },
    {
        id:2,
        name: "Kishan",
        course: "B-Tech",
        department: "SE",
        branch: "Kalol",
        basic: 45000,
        bonus: 7000
    },
    {
        id:3,
        name: "Aayushi",
        course: "M-Tech",
        depatment: "IT",
        branch: "Ahmedabad",
        basic: 60000,
        bonus: 10000
    },
    {
        id: 4,
        name: "Shweta",
        course: "B.com",
        department: "CA",
        branch: "Mumbai",
        basic: 75000,
        bonus: 25000
    },
    {
        id: 5,
        name: "Manshiii",
        course: "B-Tech",
        department: "AI",
        branch: "USA",
        basic: 80000,
        bonus: 28000
    },
    {
        id: 6,
        name: "Shreya",
        course: "BA",
        department: "English",
        branch: "Surat",
        basic: 90000,
        bonus: 35000
    },
    {
        id: 7,
        name: "Anjali",
        course: "Bsc",
        department: "Microbiology",
        branch: "Visnagar",
        basic: 95000,
        bonus: 25000
    }
];

// Salary Function
function calculateSalary(employee) {

    let hra = employee.basic * 0.20;  //HRA- House Rent Allowance
    let da = employee.basic * 0.10;  //DA- Dearness Allowance

    let gross = employee.basic + hra + da + employee.bonus;

    let tax = gross * 0.10;

    let net = gross - tax;

    return {
        hra,
        da, 
        gross,
        tax,
        net
    };
}



// Display Payslip

function displayPayslip() {

    console.log("\n====== PAYSLIP ======");

    for(let emp of employees) {

        let salary = calculateSalary(emp);

        console.log("---------------------");
        console.log("ID :", emp.id);
        console.log("Name :", emp.name);
        console.log("Course :", emp.course);
        console.log("Department :", emp.department);
        console.log("Branch :", emp.branch);
        console.log("Basic :", emp.basic);
        console.log("Bonus :", emp.bonus);
        console.log("HRA :", salary.hra);
        console.log("DA :", salary.da);
        console.log("Gross Salary :", salary.gross);
        console.log("Tax :", salary.tax);
        console.log("Net Salary :", salary.net);
    }
}


// Function Call
displayPayslip();