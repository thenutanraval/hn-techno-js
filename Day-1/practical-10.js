// Practical 10 : Custom Functions

// 1. Find Maximum Number
function find_max(a, b, c) {
    return Math.max(a, b, c);
}
console.log("Maximum Number :", find_max(10, 25, 15));


// 2. Factorial
function factorial(n) {
    let fact = 1;

    for (let i=1; i<=n; i++) {
        fact *= i;
    }

    return fact;
}

console.log("Factorial :", factorial(5));



// 3. Prime Number Check
function is_prime(n) {

    if(n < 2) {
        return false;
    }

    for(let i=2; i<n; i++) {

        if(n % i === 0) {
            return false;
        }
    }

    return true;
}

console.log("Is Prime :", is_prime(17));



// 4. Salary Calculation
function calculate_salary(basic) {

    const hra = basic * 0.20;
    const da = basic * 0.10;
    const grossSalary = basic + hra + da;

    return grossSalary;
}

console.log("Gross Salary :", calculate_salary(30000));


// 5.Student Grade
function student_grade(marks) {

    if(marks >= 90) {
        return "A+";
    } else if(marks >=80) {
        return "A";
    } else if(marks >=70) {
        return "B";
    } else if(marks >=60) {
        return "C";
    } else {
        return "Fail";
    }
}

console.log("Grade :", student_grade(85));



// 6. Palindrome
function palindrome(word) {

    const reverse = word.split("").reverse().join("");

    return word === reverse;
}
console.log("Palindrome :", palindrome("madam"));




// 7. Count Vowels
function count_vowels(sentence) {

    let count = 0;

    for(let ch of sentence.toLowerCase()) {

        if("aeiou".includes(ch)) {
            count++;
        }
    }

    return count;
}

console.log("Vowels :", count_vowels("Hello!, Nutankumar Raval"));




// 8. Fibonacci Series
function fibonacci(n) {

    let a = 0;
    let b = 1;

    console.log("Fibonacci Series :");

    for(let i=1; i<=n; i++) {
        console.log(a);

        let temp = a + b;
        a = b;
        b =temp;
    }
}

fibonacci(10);