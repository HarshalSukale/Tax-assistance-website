// Function to validate the form
function validateForm(event) {
    event.preventDefault(); // Prevents the form from being submitted by default

    const name = document.getElementById('name').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const income = parseFloat(document.getElementById('income').value);
    const deductions = parseFloat(document.getElementById('deductions').value);
    const caName = document.getElementById('ca-name').value;

    let valid = true;
    let errorMessage = "";

    // Validate name (should not be empty)
    if (name === "") {
        valid = false;
        errorMessage += "Name is required.\n";
    }

    // Validate mobile number (should be exactly 10 digits)
    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobile)) {
        valid = false;
        errorMessage += "Mobile number should be exactly 10 digits.\n";
    }

    // Validate income (should be a positive number)
    if (isNaN(income) || income <= 0) {
        valid = false;
        errorMessage += "Annual income should be a positive number.\n";
    }

    // Validate deductions (should not exceed income)
    if (deductions > income) {
        valid = false;
        errorMessage += "Deductions cannot exceed the annual income.\n";
    }

    // Validate CA selection (should not be empty)
    if (caName === "") {
        valid = false;
        errorMessage += "Please select a CA.\n";
    }

    // Show error message if validation fails
    if (!valid) {
        alert("Form submission failed:\n" + errorMessage);
    } else {
        // Show success message
        alert("Form submitted successfully!");
        // Optionally, you can also reset the form or do other actions
        document.getElementById('apply-form').reset(); // Resets the form after submission
    }
}

// Attach the validation function to form submit
document.getElementById('apply-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form submission to avoid page refresh

    // You can add your form validation or submission logic here

    // Show success message on form submission
    alert("Form submitted successfully!");

    // You can redirect or clear the form here if needed
    // window.location.href = "/thank-you"; // Example for redirection
});