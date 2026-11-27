// Get Form Elements
const form = document.getElementById("registrationForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const mobileInput = document.getElementById("mobile");
const departmentSelect = document.getElementById("department");
const yearSelect = document.getElementById("year");
const selectedEventSelect = document.getElementById("selectedEvent");

// Pre-select Event if redirected from Events/Home page
let preselectedEvent = localStorage.getItem("selectedEvent");
if (preselectedEvent && selectedEventSelect) {
    selectedEventSelect.value = preselectedEvent;
}

// Clear all validation error messages
function clearErrors() {
    let errorElements = document.getElementsByClassName("error-msg");
    for (let i = 0; i < errorElements.length; i++) {
        errorElements[i].textContent = "";
    }
}

// Form Submission
form.onsubmit = function (e) {
    e.preventDefault();

    let valid = true;

    // Name Validation (at least 3 characters)
    if (nameInput.value.trim().length < 3) {
        document.getElementById("nameError").textContent = "Full name must contain at least 3 characters.";
        valid = false;
    } else {
        document.getElementById("nameError").textContent = "";
    }

    // Email Validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
        document.getElementById("emailError").textContent = "Please enter a valid email address.";
        valid = false;
    } else {
        document.getElementById("emailError").textContent = "";
    }

    // Mobile Number Validation (exactly 10 digits)
    if (!/^\d{10}$/.test(mobileInput.value.trim())) {
        document.getElementById("mobileError").textContent = "Mobile number must contain exactly 10 digits.";
        valid = false;
    } else {
        document.getElementById("mobileError").textContent = "";
    }

    // Gender Validation
    let gender = document.querySelector('input[name="gender"]:checked');
    if (!gender) {
        document.getElementById("genderError").textContent = "Please select your gender.";
        valid = false;
    } else {
        document.getElementById("genderError").textContent = "";
    }

    // Department Validation
    if (departmentSelect.value === "") {
        document.getElementById("departmentError").textContent = "Please select your department.";
        valid = false;
    } else {
        document.getElementById("departmentError").textContent = "";
    }

    // Year of Study Validation
    if (yearSelect.value === "") {
        document.getElementById("yearError").textContent = "Please select your year of study.";
        valid = false;
    } else {
        document.getElementById("yearError").textContent = "";
    }

    // Event Validation
    if (selectedEventSelect.value === "") {
        document.getElementById("eventError").textContent = "Please select an event before registering.";
        valid = false;
    } else {
        document.getElementById("eventError").textContent = "";
    }

    // Areas of Interest Validation
    let interests = document.querySelectorAll('input[name="interest"]:checked');
    if (interests.length === 0) {
        document.getElementById("interestError").textContent = "Please select at least one area of interest.";
        valid = false;
    } else {
        document.getElementById("interestError").textContent = "";
    }

    // Stop if Invalid
    if (!valid) {
        return;
    }

    // Create Registration Object
    let interestList = [];
    for (let i = 0; i < interests.length; i++) {
        interestList.push(interests[i].value);
    }

    let registration = {
        id: "EVT" + Date.now(),
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        mobile: mobileInput.value.trim(),
        gender: gender.value,
        department: departmentSelect.value,
        year: yearSelect.value,
        event: selectedEventSelect.value,
        interests: interestList,
        comments: document.getElementById("comments").value.trim(),
        date: new Date().toLocaleDateString(),
        status: "Confirmed"
    };

    // Save Registration to localStorage
    let registrations = JSON.parse(localStorage.getItem("registrations")) || [];
    registrations.push(registration);
    localStorage.setItem("registrations", JSON.stringify(registrations));

    // Display Success Message and Participant Details
    let successBox = document.getElementById("successMessage");
    successBox.style.display = "block";
    successBox.innerHTML = `
        <h3>Registration Successful!</h3>
        <p><strong>Registration ID:</strong> ${registration.id}</p>
        <p><strong>Participant Name:</strong> ${registration.name}</p>
        <p><strong>Email:</strong> ${registration.email}</p>
        <p><strong>Mobile:</strong> ${registration.mobile}</p>
        <p><strong>Gender:</strong> ${registration.gender}</p>
        <p><strong>Department &amp; Year:</strong> ${registration.department} (${registration.year})</p>
        <p><strong>Selected Event:</strong> ${registration.event}</p>
        <p><strong>Areas of Interest:</strong> ${registration.interests.join(", ")}</p>
        <p><strong>Status:</strong> ${registration.status}</p>
        <p><a href="registrations.html">View in My Registrations &rarr;</a></p>
    `;

    // Clear Form
    form.reset();
    clearErrors();
    localStorage.removeItem("selectedEvent");
    successBox.scrollIntoView({ behavior: "smooth" });
};
