// Wait for the entire HTML document to be loaded and parsed
document.addEventListener('DOMContentLoaded', () => {

    // Get references to all the elements we need, once
    const usernameInput = document.querySelector('.username');
    const passwordInput = document.querySelector('.password');
    const usernameValidationSpan = document.querySelector('.username-validation');
    const passwordValidationSpan = document.querySelector('.password-validation');
    const signinButton = document.querySelector('input[type="submit"]');

    // Check if all elements were found before adding listeners
    if (!usernameInput || !passwordInput || !usernameValidationSpan || !passwordValidationSpan || !signinButton) {
        console.error("One or more form elements could not be found in the HTML.");
        return; // Stop execution if something is missing
    }

    // --- Event Listeners ---
    usernameInput.addEventListener('blur', validateUsername);
    passwordInput.addEventListener('blur', validatePassword);

    signinButton.addEventListener('click', (event) => {
        event.preventDefault(); // Prevent the form from actually submitting
        validateFormData();
    });


    // --- Username Validation Function ---
    function validateUsername() {
        const usernameValue = usernameInput.value.trim();

        usernameInput.classList.remove('input-error', 'input-success');
        usernameValidationSpan.textContent = '';

        if (usernameValue === '') {
            usernameValidationSpan.textContent = 'Username cannot be empty.';
            usernameInput.classList.add('input-error');
            return false;
        }
        if (usernameValue.length < 8) {
            usernameValidationSpan.textContent = 'Username must be at least 8 characters long.';
            usernameInput.classList.add('input-error');
            return false;
        }
        
        usernameInput.classList.add('input-success');
        return true;
    }

    // --- Password Validation Function ---
    function validatePassword() {
        const passwordValue = passwordInput.value.trim();

        passwordInput.classList.remove('input-error', 'input-success');
        passwordValidationSpan.textContent = '';

        if (passwordValue === '') {
            passwordValidationSpan.textContent = 'Password cannot be empty.';
            passwordInput.classList.add('input-error');
            return false;
        }
        if (passwordValue.length < 8) {
            passwordValidationSpan.textContent = 'Password must be at least 8 characters long.';
            passwordInput.classList.add('input-error');
            return false;
        }

        passwordInput.classList.add('input-success');
        return true;
    }

    // --- Final Data Validation on Submit ---
    function validateFormData() {
        const isUsernameValid = validateUsername();
        const isPasswordValid = validatePassword();

        if (isUsernameValid && isPasswordValid) {
            alert('Form submitted successfully!');
            // In a real application, you would submit the form here.
        } else {
            alert('Please fix the errors in the form.');
        }
    }
});