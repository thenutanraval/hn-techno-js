// Practical 23 : Hospital Management System

// Patient Data
let patients = [
    {
        id: 1,
        name: "Nutankumar Govindbhai Raval",
        age: 21,
        disease: "Fever",
        admitted : true
    },

    {
        id: 2,
        name: "Aayushi Mehulbhai Raval",
        age: 17,
        desease: "Dengue",
        admitted: true
    },

    {
        id: 3,
        name: "Piyush Pidabhai Prajapati",
        age: 20,
        disease: "Malaria",
        admitted: false
    },

    {
        id: 4,
        name: "Kishmatbhai Dineshbhai Raval",
        age: 19,
        disease: "Fever",
        admitted: false
    },
];


// Step-2 : Display Patients
function displayPatients() {

    console.log("\n===== Patients List =====");

    for (let patient of patients) {

        console.log(
            "Id :", patient.id,
            "| Name :", patient.name,
            "| Age :", patient.age,
            "| Disease :", patient.disease,
            "| Admitted :", patient.admitted
        );

    }

}

// Step-3 : Add Patient
function addPatient(id, name, age, disease) {

    patients.push({
        id,
        name,
        age,
        disease,
        admitted: true
    });

    console.log("\nPatient Added Successfully.");

}

// Step-4 : Search Patient
function searchPatient(name) {

    let patient = patients.find(
        p => p.name.toLowerCase() === name.toLowerCase()
    );

    if(patient) {

        console.log("\n===== Patient Found =====");
        console.log(patient);

    } else {

        console.log("\nPatient Not Found.");

    }

}


// Function call

displayPatients();
addPatient(5, "Vijayji Bharatji Thakor", 23, "Malaria");
searchPatient("Nutankumar Govindbhai Raval");
displayPatients();



// Part-2 : Step-5 : Update Disease
function updateDisease(id, newDisease) {

    let patient = patients.find(p => p.id === id);

    if(patient) {

        patient.disease = newDisease;

        console.log("\nDisease Updated Successfully.");

    } else {

        console.log("\nPatient Not Found.");

    }

}

// Function call
updateDisease(2, "Typhoid");


// Step-6 : Discharge Patient
function dischargePatient(id) {

    let patient = patients.find(p => p.id === id);

    if(patient) {

        patient.admitted = false;

        console.log("\nPatient Discharged Successfully.");

    } else {

        console.log("\nPatient Not Found");

    }

}

// Function call
dischargePatient(1);
displayPatients();


// Step-7 : Total Patients
function totalPatients() {

    console.log("\nTotal Patients :", patients.length);

}

// function call
totalPatients();


// Step-8 : Critical Patients (Bonus)
function criticalPatients() {

    console.log("\n===== Critical Patients ======");

    let critical = patients.filter(
        p => 
            p.disease === "Dengue" ||
        p.disease === "Typhoid" ||
        p.disease === "Malaria"
    );

    if(critical.length === 0) {

        console.log("No Critical Patients.");

    } else {

        critical.forEach(patient => {
            console.log(patient);

        });

    } 
}

// function call
criticalPatients();
displayPatients();
totalPatients();
