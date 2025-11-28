
    // 🔹 Datos simulados de ejemplo (puedes conectar esto a tu backend luego)
    const consultas = JSON.parse(localStorage.getItem('consultas')) || [];
    const historial = JSON.parse(localStorage.getItem('historial')) || [];

    const tablaConsultas = document.querySelector('#tablaConsultas tbody');
    const tablaHistorial = document.querySelector('#tablaHistorial tbody');

    // Mostrar consultas pendientes
    function mostrarConsultas() {
      tablaConsultas.innerHTML = '';
      consultas.forEach((c, index) => {
        tablaConsultas.innerHTML += `
          <tr>
            <td>${c.nombre}</td>
            <td>${c.email}</td>
            <td>${c.telefono}</td>
            <td>${c.mensaje}</td>
            <td>
              <button class="btn btn-sm btn-danger" onclick="eliminarConsulta(${index})">
                Eliminar
              </button>
            </td>
          </tr>`;
      });
    }

    // Mostrar historial
    function mostrarHistorial() {
      tablaHistorial.innerHTML = '';
      historial.forEach((h) => {
        tablaHistorial.innerHTML += `
          <tr>
            <td>${h.nombre}</td>
            <td>${h.email}</td>
            <td>${h.telefono}</td>
            <td>${h.mensaje}</td>
            <td>${h.fecha}</td>
          </tr>`;
      });
    }

    // Eliminar una consulta (mover a historial)
    function eliminarConsulta(index) {
      const consulta = consultas.splice(index, 1)[0];
      consulta.fecha = new Date().toLocaleString();
      historial.push(consulta);

      localStorage.setItem('consultas', JSON.stringify(consultas));
      localStorage.setItem('historial', JSON.stringify(historial));

      mostrarConsultas();
      mostrarHistorial();
    }

    // Cargar datos al iniciar
    mostrarConsultas();
    mostrarHistorial();
