document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");
  
    const nameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone-no");
    const passwordInput = document.getElementById("password");
    const experienceInput = document.getElementById("experience-level");
    const salaryInput = document.getElementById("expected-salary");
    const termsCheckbox = document.getElementById("checkbox");
  
    const inputs = [nameInput, emailInput, phoneInput, passwordInput, experienceInput, salaryInput];
  
    inputs.forEach(input => {
      input.addEventListener("focus", () => input.classList.add("focused"));
      input.addEventListener("blur", () => input.classList.remove("focused"));
      input.addEventListener("input", () => validateField(input));
    });
  
    function validateField(input) {
      const id = input.id;
      const value = input.value.trim();
      let isValid = true;
  
      if (id === "full-name") {
        isValid = /^[a-zA-Z ]{3,}$/.test(value);
      } else if (id === "email") {
        isValid = /^[^@]+@[^@]+\.[^@]+$/.test(value);
      } else if (id === "phone-no") {
        isValid = /^\d{11}$/.test(value);
      } else if (id === "password") {
        isValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/.test(value);
      } else if (id === "experience-level") {
        isValid = value !== "";
      } else if (id === "expected-salary") {
        isValid = parseFloat(value) > 0;
      }
  
      input.classList.remove("valid", "invalid");
      if (value !== "") {
        input.classList.add(isValid ? "valid" : "invalid");
      }
  
      return isValid;
    }
  
    form.addEventListener("submit", function (e) {
      e.preventDefault();
  
      let allValid = true;
  
      if (!validateField(nameInput)) {
        alert("Please enter a valid name (at least 3 letters).");
        allValid = false;
      } else if (!validateField(emailInput)) {
        alert("Please enter a valid email address.");
        allValid = false;
      } else if (!validateField(phoneInput)) {
        alert("Please enter a valid phone number (11 digits).");
        allValid = false;
      } else if (!validateField(passwordInput)) {
        alert("Password must contain uppercase, lowercase, and a number.");
        allValid = false;
      } else if (!validateField(experienceInput)) {
        alert("Please select your experience level.");
        allValid = false;
      } else if (!validateField(salaryInput)) {
        alert("Please enter a positive expected salary.");
        allValid = false;
      } else if (!termsCheckbox.checked) {
        alert("You must agree to the terms and conditions.");
        allValid = false;
      }
  
      if (allValid) {
        alert("Form submitted successfully!");
        form.reset();
  
        inputs.forEach(input => input.classList.remove("valid", "invalid"));
      }
    });
  });
  