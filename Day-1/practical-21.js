// Practical 21 : Banking System

// Step 1 - Account Data
let accounts = [
    {
        id: 1,
        name: "Nutan",
        balance: 10000,
        pin: 1234
    },

    {
        id: 2,
        name: "Jiger",
        balance: 5000,
        pin: 5678
    },

    {
        id: 3,
        name: "Umang",
        balance: 8000,
        pin: 4321
    }
];

let transactions = [];


// Step 2- Display Accounts
function displayAccounts(){

    console.log("\n===== Bank Accounts =====");

    for(let account of accounts) {

        console.log(
            "ID :", account.id,
            "| Name :", account.name,
            "| Balance :", account.balance
        );

    }

}

function transactionHistory() {

    console.log("\n===== transaction History =====");

    for(let transaction of transactions) {
        console.log(transaction);

    }

}


// Step 3- Function Call
displayAccounts();
transactionHistory();


// Step 4- Create New Account
function createAccounts(id, name, balance, pin) {

    accounts.push ({
        id,
        name,
        balance,
        pin
    });

    console.log("\nNew Account Created Successfully.");
}



// Function Call
createAccounts(4, "Sahil", 12000, 1111);

displayAccounts();


// Step 5 - Deposite Function
function deposite(id, amount) {

    let account = accounts.find(a => a.id === id);

    if(account) {

        account.balance += amount;

        console.log("\nDeposite Successful.");
        console.log("New Balance :", account.balance);

    } else {

        console.log("\nAccount Not Found.");

    }

}

transactions.push("Deposit: ${amount} to $ {account.name}");


// Function Call
deposite(1, 5000);

displayAccounts();



//Step 6- Withdraw Money
function withdraw(id, amount) {

    let account = accounts.find(a => a.id === id);

    if(!account) {

        console.log("\nAccount Not Found.");
        return;
    }


    if(account.balance >= amount) {

        account.balance -= amount;

        console.log("\nWithdrawal Successful.");
        console.log("Withdraw Amount :", amount);
        console.log("Remaining Balance :", account.balance);

    } else {

        console.log("\nInsufficient Balance.");

    }

}

transactions.push("Withdraw: ${amount} from $ {account.name}");


// Function call
withdraw(1, 3000);
withdraw(2, 10000);

displayAccounts();


// Step 7 - Check Balance
function checkBalance(id) {

    let account = accounts.find(a => a.id === id);

    if(account) {
        console.log("\n===== Account Balance =====");
        console.log("Account Holder :", account.name);
        console.log("Current Balance :", account.balance);

    } else {

        console.log("\nAccount Not Found.");
    }

}

// Function call
checkBalance(1);
checkBalance(2);


// Step 8 - Change PIN

function changePin(id, oldPin, newPin) {

    let account = accounts.find( a => a.id === id);

    if(!account) {
        console.log("\nAccount Not Found.");
        return;
    }

    if(account.pin === oldPin) {

        account.pin = newPin;

        console.log("\nPin Changed Successfully.");

    } else {

        console.log("\nIncorrect Old Pin.");

    }

}


// Function call
changePin(1, 1234, 9999);
// changePin(1, 1232, 4444); //Incorrect Old Pin



// Step 9 - Delete Account
function deleteAccount(id) {

    let index = accounts.findIndex(a => a.id === id);

    if(index !== -1) {

        accounts.splice(index, 1);

        console.log("\nAccount Deleted Successfully.");

    } else {

        console.log("\nAccount Not Found.");

    }

}


// Function Call
deleteAccount(3);
displayAccounts();