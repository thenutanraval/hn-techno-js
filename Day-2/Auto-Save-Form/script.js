

//1. DOM Selection
const nameInput =
document.getElementById("name");

const emailInput =
document.getElementById("email");

const phoneInput =
document.getElementById("phone");

const messageInput =
document.getElementById("message");

const clearBtn =
document.getElementById("clearBtn");


const counter =
document.getElementById("counter");


const status =
document.getElementById("status");

const themeBtn =
document.getElementById("themeBtn");

const savedTheme =
localStorage.getItem("theme");
if(savedTheme ===  "dark") {
    document.body.classList.add("dark-mode");
}


// 2. saveData() Function
function saveData() {
    const formData = {
        name: nameInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
        message: messageInput.value
    };

    localStorage.setItem("formData", JSON.stringify(formData));
}

status.textContent = "✅Data Saved";
status.textContent = `✅Saved at ${new Date().toLocaleTimeString()}`;


// 3. loadData() Function
function loadData(){
    const data =
    JSON.parse(localStorage.getItem("formData"));


    if(data) {
        nameInput.value = data.name;
        emailInput.value = data.email;
        phoneInput.value = data.phone;
        messageInput.value = data.message;
    }
}

// 4. updateCounter() Function
function updateCounter(){
    counter.textContent = `${messageInput.value.length} / 200 Characters`;
}


// 5. For the Dark-Mode
themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", "dark");

    if(document.body.classList.containers("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});


// 6. Event Function
nameInput.addEventListener("input", saveData);
emailInput.addEventListener("input", saveData);
phoneInput.addEventListener("input", saveData);
messageInput.addEventListener("input", saveData);
messageInput.addEventListener("input", updateCounter);


loadData();
updateCounter();


clearBtn.addEventListener("click", function () {

    localStorage.removeItem("formData");

    nameInput.value = "";
    emailInput.value = "";
    phoneInput.value = "";
    messageInput.value = "";

});