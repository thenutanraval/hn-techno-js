// Practical 05 : Loan Eligibility

// Store applicant details
const age = 21;
const salary = 35000;
const experience = 3;

// Check loan eligibility
if(age >= 21) {
    
    if(salary >= 30000) {

        if(experience >= 2) {
            console.log("Eligible for Loan");
        } else {
            console.log("Not Eligible for Loan");
        }

    } else {
        console.log("Not Eligible for Loan");
    }
} else {
    console.log("Not Eligible for Loan")
}