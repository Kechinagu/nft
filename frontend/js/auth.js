// Auth Page Functions
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const toggleForms = document.getElementById('toggle-forms');

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;

      try {
        const response = await auth.login(email, password);
        auth.setToken(response.token, response.userId);
        notify.success('Login successful!');
        setTimeout(() => {
          window.location.href = '/pages/dashboard.html';
        }, 1000);
      } catch (error) {
        notify.error(error.message);
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('register-email').value;
      const password = document.getElementById('register-password').value;
      const fullName = document.getElementById('register-name').value;
      const phone = document.getElementById('register-phone').value;

      try {
        const response = await auth.register(email, password, fullName, phone);
        auth.setToken(response.token, response.userId);
        notify.success('Account created successfully!');
        setTimeout(() => {
          window.location.href = '/pages/dashboard.html';
        }, 1000);
      } catch (error) {
        notify.error(error.message);
      }
    });
  }

  if (toggleForms) {
    toggleForms.addEventListener('click', () => {
      const loginContainer = document.getElementById('login-container');
      const registerContainer = document.getElementById('register-container');

      if (loginContainer.style.display !== 'none') {
        loginContainer.style.display = 'none';
        registerContainer.style.display = 'block';
        toggleForms.textContent = 'Already have an account? Login';
      } else {
        loginContainer.style.display = 'block';
        registerContainer.style.display = 'none';
        toggleForms.textContent = 'Don\'t have an account? Register';
      }
    });
  }
});
