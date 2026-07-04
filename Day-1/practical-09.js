// Practical 09 : Regex Validation

// Email Validation
const email ="nutanraval1611@gmail.com";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mobile Number Validation 
const mobile ="9023783615";
const mobileRegex = /^[6-9]\d{9}$/;

// Aadhaar Validation
const aadhaar = "533735056807";
const aadhaarRegex = /^\d{12}$/;

// PAN Validation
const pan = "HCDPR9077J";
const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

// Password Validation
const password = "Nut@4790";
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&]).{8,}$/;

console.log("Email :", emailRegex.test(email));
console.log("Mobile :", mobileRegex.test(mobile));
console.log("Aadhaar :", aadhaarRegex.test(aadhaar));
console.log("PAN :", panRegex.test(pan));
console.log("Password :", passwordRegex.test(password));