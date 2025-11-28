document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registroForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    if (password !== confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }

    const userData = {
      username: document.getElementById('username').value.trim(),
      fullName: document.getElementById('fullName').value.trim(),
      email: document.getElementById('email').value.trim(),
      phone: document.getElementById('phone').value.trim() || '',
      password: password
    };

    try {
      await registerUser(userData); // 👈 usa la función del api.js
      alert('¡Registro exitoso! Bienvenido.');
      window.location.href = './login.html';
    } catch (err) {
      alert(` Error: ${err.message}`);
    }
  });
});