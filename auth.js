document.addEventListener('DOMContentLoaded', () => {
    // Handle Login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = loginForm.querySelector('button');
            const originalText = btn.innerText;

            btn.innerText = 'Signing In...';
            btn.style.opacity = '0.7';
            btn.disabled = true;

            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        });
    }

    // Handle Signup
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = signupForm.querySelector('button');

            btn.innerText = 'Creating Account...';
            btn.style.opacity = '0.7';
            btn.disabled = true;

            setTimeout(() => {
                // Determine where to go - usually to login or direct to app
                // Let's go to index for smooth UX
                window.location.href = 'index.html';
            }, 1000);
        });
    }
});
