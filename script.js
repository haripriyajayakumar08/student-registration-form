document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let fullName = document.getElementById("fullName").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let course = document.getElementById("course").value;

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("phoneError").textContent = "";
    document.getElementById("courseError").textContent = "";
    document.getElementById("successMessage").textContent = "";

    let isValid = true;

    if (fullName === "") {
        document.getElementById("nameError").textContent = "Full Name is required.";
        isValid = false;
    }

    if (email === "") {
        document.getElementById("emailError").textContent = "Email Address is required.";
        isValid = false;
    } else if (!email.includes("@")) {
        document.getElementById("emailError").textContent = "Please enter a valid email.";
        isValid = false;
    }

    if (phone === "") {
        document.getElementById("phoneError").textContent = "Phone Number is required.";
        isValid = false;
    } else if (!/^[0-9]{10}$/.test(phone)) {
        document.getElementById("phoneError").textContent = "Phone Number must be 10 digits.";
        isValid = false;
    }

    if (course === "") {
        document.getElementById("courseError").textContent = "Please select a course.";
        isValid = false;
    }

    if (isValid) {
        document.getElementById("successMessage").textContent =
            "Registration successful!";

        document.getElementById("registrationForm").reset();
    }

});