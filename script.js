/**
 * Frontend Demo Login Page - JavaScript Logic
 * Handles form validation, password visibility toggle, and interactive feedback.
 * NOTE: This is a frontend demo only. No data is sent to a backend server.
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const messageArea = document.getElementById('messageArea');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const eyeIcon = document.getElementById('eyeIcon');
    const rememberMeCheckbox = document.getElementById('rememberMe');
    const forgotPasswordLink = document.getElementById('forgotPasswordLink');
    const signupLink = document.getElementById('signupLink');

    // 1. Toggle Password Visibility
    togglePasswordBtn.addEventListener('click', () => {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';

        // Switch eye icon between open and closed
        if (isPassword) {
            eyeIcon.classList.remove('fa-eye');
            eyeIcon.classList.add('fa-eye-slash');
            togglePasswordBtn.setAttribute('aria-label', 'Hide password');
        } else {
            eyeIcon.classList.remove('fa-eye-slash');
            eyeIcon.classList.add('fa-eye');
            togglePasswordBtn.setAttribute('aria-label', 'Show password');
        }
    });

    // 2. Helper Function: Validate Email Format
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // 3. Form Submit & Validation Handler
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent actual form submission

        // Reset previous validation states
        clearErrors();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        let isValid = true;

        // Validate Email
        if (email === '') {
            showFieldError(emailInput, emailError, 'Email address is required.');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showFieldError(emailInput, emailError, 'Please enter a valid email address.');
            isValid = false;
        } else {
            showFieldSuccess(emailInput);
        }

        // Validate Password
        if (password === '') {
            showFieldError(passwordInput, passwordError, 'Password is required.');
            isValid = false;
        } else if (password.length < 6) {
            showFieldError(passwordInput, passwordError, 'Password must be at least 6 characters long.');
            isValid = false;
        } else {
            showFieldSuccess(passwordInput);
        }

        // If validation fails
        if (!isValid) {
            showMessage('Please fix the errors above before submitting.', 'error');
            return;
        }

        // If validation succeeds (Frontend Demo Success)
        // Note: No passwords or sensitive data are stored or transmitted.
        const rememberStatus = rememberMeCheckbox.checked ? ' (Remembered)' : '';
        showMessage(
            `🎉 Login successful! Welcome, ${email}${rememberStatus}. <br><small style="font-weight:normal;opacity:0.9;">[Frontend Demo Only: No credentials were transmitted or stored.]</small>`,
            'success'
        );

        // Optional: Reset form after success (except remember me if desired, or full reset)
        // loginForm.reset();
        // clearFieldStyles([emailInput, passwordInput]);
    });

    // Helper: Show field-specific error
    function showFieldError(inputElement, errorElement, message) {
        inputElement.classList.add('error');
        inputElement.classList.remove('success');
        errorElement.textContent = message;
    }

    // Helper: Show field-specific success
    function showFieldSuccess(inputElement) {
        inputElement.classList.remove('error');
        inputElement.classList.add('success');
    }

    // Helper: Clear all errors and field states
    function clearErrors() {
        emailError.textContent = '';
        passwordError.textContent = '';
        emailInput.classList.remove('error', 'success');
        passwordInput.classList.remove('error', 'success');
        messageArea.classList.add('hidden');
        messageArea.textContent = '';
        messageArea.className = 'message-area hidden';
    }

    // Helper: Clear field styles only
    function clearFieldStyles(inputs) {
        inputs.forEach(input => input.classList.remove('error', 'success'));
    }

    // Helper: Display general banner message
    function showMessage(text, type) {
        messageArea.innerHTML = text;
        messageArea.className = `message-area ${type}`;
    }

    // 4. Interactive alerts for demo links (Forgot Password & Sign Up)
    forgotPasswordLink.addEventListener('click', (e) => {
        e.preventDefault();
        alert('ℹ️ [Frontend Demo]: Password reset functionality is not implemented in this demo.');
    });

    signupLink.addEventListener('click', (e) => {
        e.preventDefault();
        alert('ℹ️ [Frontend Demo]: Sign up page is not implemented in this demo.');
    });
});
