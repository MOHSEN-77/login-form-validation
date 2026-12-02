// Wait for the entire HTML document to be loaded and parsed
document.addEventListener('DOMContentLoaded', () => {

    // Get references to all the elements we need, once
    const form = document.querySelector('form');
    const usernameInput = document.querySelector('.username');
    const passwordInput = document.querySelector('.password');
    const usernameValidationSpan = document.querySelector('.username-validation');
    const passwordValidationSpan = document.querySelector('.password-validation');

    // Check if all elements were found before adding listeners
    if (!form || !usernameInput || !passwordInput || !usernameValidationSpan || !passwordValidationSpan) {
        console.error("One or more form elements could not be found in the HTML.");
        return; // Stop execution if something is missing
    }

    // --- Event Listeners ---
    // Listening on the form means the button click and the Enter key both work
    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent the form from actually submitting
        validateFormData();
    });

    usernameInput.addEventListener('blur', validateUsername);
    passwordInput.addEventListener('blur', validatePassword);

    // Clear the error state while the user is correcting the field
    usernameInput.addEventListener('input', () => clearFieldState(usernameInput, usernameValidationSpan));
    passwordInput.addEventListener('input', () => clearFieldState(passwordInput, passwordValidationSpan));


    // --- Helpers ---
    function clearFieldState(input, validationSpan) {
        input.classList.remove('input-error', 'input-success');
        validationSpan.textContent = '';
    }

    // --- Username Validation Function ---
    function validateUsername() {
        const usernameValue = usernameInput.value.trim();

        clearFieldState(usernameInput, usernameValidationSpan);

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
        // No trim here: spaces are valid password characters
        const passwordValue = passwordInput.value;

        clearFieldState(passwordInput, passwordValidationSpan);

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
        }
        // Errors are already shown inline, so no extra alert is needed.
    }
});
