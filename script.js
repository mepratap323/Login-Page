// Get references to important HTML elements
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const successMessage = document.getElementById('successMessage');

// Add event listener to form - listens for form submission
loginForm.addEventListener('submit', function(event) {
    // Prevent the page from refreshing (default browser behavior)
    event.preventDefault();
    
    // Clear previous error messages
    clearErrors();
    
    // Get values from input fields
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    
    // Validate email and password
    let isValid = true;
    
    if (email === '') {
        showError(emailError, 'Email is required');
        isValid = false;
    }
    
    if (password === '') {
        showError(passwordError, 'Password is required');
        isValid = false;
    }
    
    // If everything is valid, show success message
    if (isValid) {
        showSuccess();
    }
});

// Function to show error message under specific input
function showError(errorElement, message) {
    errorElement.textContent = message;
}

// Function to clear all error messages
function clearErrors() {
    emailError.textContent = '';
    passwordError.textContent = '';
}

// Function to show success message
function showSuccess() {
    successMessage.textContent = 'Login successful! Welcome back!';
    successMessage.style.display = 'block';
    
    // Optional: Clear form after success
    // loginForm.reset();
    
    // Scroll to success message
    successMessage.scrollIntoView({ behavior: 'smooth' });
}

// Add real-time validation as user types (optional enhancement)
emailInput.addEventListener('input', function() {
    if (emailError.textContent) {
        clearErrors();
    }
});

passwordInput.addEventListener('input', function() {
    if (passwordError.textContent) {
        clearErrors();
    }
});

