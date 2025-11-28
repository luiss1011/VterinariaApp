document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('appointmentForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validar fecha futura
    const dateInput = document.getElementById('date').value;
    const selectedDate = new Date(dateInput);
    const now = new Date();

    if (selectedDate <= now) {
      alert('❌ La fecha y hora deben ser futuras.');
      return;
    }

    // Obtener datos
    const service = document.getElementById('service').value;
    const notes = document.getElementById('notes').value.trim();

    if (!service) {
      alert('⚠️ Por favor selecciona un servicio.');
      return;
    }

    // ✅ Obtener userId del localStorage (usuario logueado)
    const user = JSON.parse(localStorage.getItem('user'));
    const token = localStorage.getItem('authToken');

    if (!user || !token) {
      alert('❌ Debes iniciar sesión para agendar una cita.');
      window.location.href = './login.html';
      return;
    }

    const appointmentData = {
      clientId: user.id,  // ⚠️ Solo si tu backend lo espera (mejor usar token)
      date: dateInput,      // formato ISO aceptado por new Date()
      service,
      notes
    };

    try {
      const response = await fetch(`${CONFIG.API_BASE_URL}/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(appointmentData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Error al agendar cita');
      }

      alert(`✅ ¡Cita agendada!\nFecha: ${new Date(dateInput).toLocaleString()}\nServicio: ${service}`);
      
      // Opcional: redirigir a mis citas
      window.location.href = './index.html';

    } catch (err) {
      console.error('Error:', err);
      alert(`❌ ${err.message}`);
    }
  });
});