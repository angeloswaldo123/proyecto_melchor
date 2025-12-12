function togglePasswordVisibility() {
       const passwordInput = document.getElementById('password');

       const toggleIcon = document.getElementById('togglePassword');

       if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.textContent = 'Ocultar';
    } else {
        passwordInput.type = 'password';
        toggleIcon.textContent = 'Ver';
    }
}