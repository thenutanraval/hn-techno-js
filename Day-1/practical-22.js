// Practical 22 : Inventory Management System

// Useful for the GitHub and Internship both

//Part-1 =>  Step-1 : Product Data
let products = [
    {
        id: 1,
        name: "Laptop",
        price: 50000,
        stock: 10
    },
    {
        id: 2,
        name: "Mouse",
        price: 800,
        stock: 50
    },
    {
        id: 3,
        name: "Keyboard",
        price: 800,
        stock: 50
    },

];


// Step-2 :Display  Products
function displayProducts(){

    console.log("\n===== Product List =====");

    for(let product of products) {

        console.log(
            "ID :", product.id,
            "| Name :", product.name,
            "| Price :", product.price,
            "| Stock :", product.stock
            
        );

    }

}


// Step-3 : Add Product
function addProduct(id, name, price, stock) {

    products.push ({
        id,
        name,
        price,
        stock
    });

    console.log("\nProduct Added Successfully.");

}


// Step-4 : Function Calls
displayProducts();

addProduct(4, "Monitor", 12000, 8);
addProduct(5, "Pendrive", 450, 16);
addProduct(6, "Padded Cover", 120, 6);
addProduct(7, "Wireless Keyboard", 1500, 10);
addProduct(8, "Wireless Mouse", 1050, 4);

displayProducts();



// Part-2 => Step- 5 : Search Product
function searchProduct(name) {

    let product = products.find(
        p => p.name.toLowerCase() === name.toLowerCase()
    );

    if(product) {
        console.log("\n===== Product Found =====");
        console.log(product);
    } else {
        console.log("\nProduct Not Found.");

    }

}

// Function Call
searchProduct("Leptop");


// Step-6 : Update Stock
function updateStock(id, newStock) {

    let product = products.find(p => p.id === id);

    if(product) {

        product.stock = newStock;

        console.log("\nStock Update Successfully.");

    } else {

        console.log("\nProduct Not Found.");

    }

}

// Function Call
updateStock(2, 75);



// Step-7 :Delete Product
function deleteProduct(id) {

    let index = products.findIndex(p => p.id === id);

    if(index !== -1) {

        products.splice(index, 1);

        console.log("\nProduct Deleted Successfully.");

    } else {

        console.log("\nProduct Not Found.");

    }

}


// function call
deleteProduct(3);

// Step-8 :Display Updated Products

displayProducts();


// Step-9: (Bonus): Total Inventory Value
function totalInventoryValue() {

    let total = 0;

    for(let product of products) {

        total += product.price * product.stock;

    }

    console.log("\n===== Inventory Value =====");
    console.log("Total Value :$" + total);

}


// function call
totalInventoryValue();



// Step-10: (Professtional Feature) : Low Stock Alert
function lowStockAlert() {

    console.log("\n===== Low Stock Products ===== ");

    let lowStock = products.filter(product => product.stock < 10);

    if(lowStock.length === 0) {

        console.log("No Low Stock Products.");

    } else {

        lowStock.forEach(product => {
            console.log(product);
        });

    }

}


// Function call
lowStockAlert();