// Login Section 
const loginForm = document.getElementById("loginForm");
if(loginForm){
    loginForm.addEventListener("submit", function(e){
        e.preventDefault();

        const usernameInput = document.getElementById("username").value.trim();
        const passwordInput = document.getElementById("password").value.trim();
        const nameError = document.getElementById("nameError");
        const passError = document.getElementById("passError");
        
 
        // Clear errors
        nameError.textContent = "";
        passError.textContent = "";

        let valid = true;

        if(usernameInput !== "" && usernameInput.length < 3){
            nameError.textContent = "Username must be at least 3 characters";
            valid = false;
        }
        if(passwordInput !== "" && passwordInput.length < 4){
            passError.textContent = "Password must be at least 4 characters";
            valid = false;
        }

        if(!valid) return;

        // Save username to localStorage
        localStorage.setItem("username", usernameInput || "Guest");
        localStorage.setItem("loggedIn", "true");
        localStorage.removeItem("appointments"); // Clear old

        // Redirect to booking page
        window.location.href = "bookin.html";
    });
}

// Booking Section
const bookingForm = document.getElementById("bookingForm");
const nameInput = document.getElementById("name");
const dateInput = document.getElementById("date");
const timeInput = document.getElementById("time");
const nameError = document.getElementById("nameError");
const dateError = document.getElementById("dateError");
const timeError = document.getElementById("timeError");
const appointmentList = document.getElementById("appointmentList");
const totalAppointments = document.getElementById("totalAppointments");
const logoutBtn = document.getElementById("logoutBtn");

let appointments = [];

// ====== Check login & Load Data 
if(window.location.pathname.includes("bookin.html")){
    if(localStorage.getItem("loggedIn") !== "true"){
        window.location.href = "index.html";
    } else {
        const username = localStorage.getItem("username") || "Guest";
        document.getElementById("welcome").textContent = `Welcome, ${username}!`;

        const savedAppointments = JSON.parse(localStorage.getItem("appointments")) || [];
        appointments = savedAppointments;
        displayAppointments();
    }
}

// ====== Booking Form Submit ======
if(bookingForm){
    bookingForm.addEventListener("submit", function(e){
        e.preventDefault();

        // Clear errors
        nameError.textContent = "";
        dateError.textContent = "";
        timeError.textContent = "";

        const name = nameInput.value.trim();
        const date = dateInput.value;
        const time = timeInput.value;

        let valid = true;

        if(name.length < 5){
            nameError.textContent = "Name must be at least 5 characters";
            valid = false;
        }
        if(!date){
            dateError.textContent = "Date is required";
            valid = false;
        }
        if(!time){
            timeError.textContent = "Time is required";
            valid = false;
        }

        if(!valid) return;

        const appointment = { name, date, time };
        appointments.push(appointment);

        localStorage.setItem("appointments", JSON.stringify(appointments));
        displayAppointments();
        bookingForm.reset();
    });
}

//Display Appointments
function displayAppointments(){
    appointmentList.innerHTML = "";
    appointments.forEach(appt => {
        const li = document.createElement("li");
        li.textContent = `${appt.name} - ${appt.date} at ${appt.time}`;
        li.className = "appointment-item";
        appointmentList.appendChild(li);
    });
    totalAppointments.textContent = `Total Appointments: ${appointments.length}`;
}
// Logout 
if(logoutBtn){
    logoutBtn.addEventListener("click", function(){
        localStorage.removeItem("username");
        localStorage.removeItem("loggedIn");
        localStorage.removeItem("appointments");
        window.location.href = "index.html";
    });
}
//  Clear Login Inputs on Load 
window.addEventListener("load", function(){
    const usernameField = document.getElementById("username");
    const passwordField = document.getElementById("password");
    if(usernameField) usernameField.value = "";
    if(passwordField) passwordField.value = "";
});