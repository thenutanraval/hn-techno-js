// Practical 19 : Library Management System



// Book Data
let books = [
    {
        id: 1,
        title: "JavaScript",
        author: "John",
        available: true
    },
    {
        id: 2,
        title: "Python",
        author: "David",
        available: true
    },
    {
        id: 3,
        title: "Java",
        author: "James",
        available: false
    }
]

// Display Books
function displayBooks() {

    console.log("\n===== Library Books =====");

    for (let book of books) {

        console.log(
            "ID :", book.id,
            "| Title :", book.title,
            "| Author :",  book.author,
            "| Available :", book.available
        );
    }
}


// Add Books
function addBook(id, title, author) {

    books.push({
        id,
        title,
        author,
        available: true
    });

    console.log("\nBook Added Successfully.");
}



// Search Book

function searchBook(title) {

    let book = books.find(
        b => b.title.toLowerCase() === title.toLowerCase()
    );


    if(book) {
        console.log("\nBook Found: ");
        console.log(book);
    } else {
        console.log("\nBook Not Found:");
    }
}


// Testing
displayBooks();

addBook(4, "Node.js", "Ryan Dahl");
addBook(2, "Python", "Nutan");

searchBook("Python");

displayBooks();




// Part 2 : 
// Issue Book

function issueBook(id) {

    let book = books.find(b => b.id === id);

    if(book && book.available) {
        book.available = false;
        console.log("\nBook Issued Successfully.");
    } else {

        console.log("\nBook is not Available.");
    }
}



// Return Book
function returnBook(id) {

    let book = books.find(b => b.id === id);

    if(book) {
        book.available = true;
        console.log("Book Returned Successfully.");
    }
}


// Delete Book
function deleteBook(id) {

    books = books.filter(b => b.id !== id);

    console.log("Book Deleted Successfully.");
}



// Available Book
function availableBooks() {

    console.log("\n===== Available Books =====");

    let available = books.filter(b => b.available);

    available.forEach(book => {
        console.log(book);
    });
}



// Total Books
function totalBooks() {
     console.log("\nTotal Books :", books.length);
}




// Function Call

displayBooks();

// issueBook(1);
issueBook(2);

// returnBook(3);
returnBook(2);

// deleteBook(2);

availableBooks();

totalBooks();

displayBooks();


