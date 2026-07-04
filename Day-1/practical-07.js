// Practical 07 : Pattern Programs


// 1. Triangle Pattern
for (let i=1; i<=5; i++) {

    let pattern = "";

    for (let j=1; j<=i; j++) {
        pattern += "*";
    }

    console.log(pattern);
}



// 2. Number Pattern
for (let i=1; i<=5; i++) {
    let pattern ="";

    for (let j=1; j<=i; j++) {
        pattern +=j;
    }
    console.log(pattern);
}



// 3. Alphabet Pattern
for (let i=1; i<=5; i++) {

    let pattern ="";

    for(let j=1; j<=i; j++) {
        pattern += String.fromCharCode(64 + j);
    }

    console.log(pattern);
}
