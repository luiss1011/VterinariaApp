document.addEventListener("DOMContentLoaded", async () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user || user.role !== "admin") {
    window.location.href = "./login.html";
    return;
  }

  const tablaBody = document.querySelector("#tablaConsultas tbody");

  async function cargarCitas() {
    tablaBody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center">Cargando...</td>
      </tr>
    `;

    try {
      const data = await getAppointments();
      tablaBody.innerHTML = "";

      data.appointments.forEach(cita => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
          <td>${cita.client.fullName}</td>
          <td>${cita.client.email}</td>
          <td>${new Date(cita.date).toLocaleString()}</td>
          <td>${cita.service}</td>
          <td>${cita.notes || 'Sin notas'}</td>
          <td>
            <span class="badge bg-${
              cita.status === "pendiente" ? "warning" :
              cita.status === "confirmada" ? "success" :
              "danger"
            }">
              ${cita.status}
            </span>
          </td>
          <td>
            <button class="btn btn-success btn-sm btn-approve" data-id="${cita._id}">
              Aprobar
            </button>
            <button class="btn btn-danger btn-sm btn-cancel" data-id="${cita._id}">
              Cancelar
            </button>
          </td>
        `;

        tablaBody.appendChild(tr);
      });

      asignarEventos();

    } catch (err) {
      tablaBody.innerHTML = `
        <tr>
          <td colspan="7" class="text-center text-danger">
            Error al cargar citas
          </td>
        </tr>
      `;
      console.error(err);
    }
  }

  function asignarEventos() {
    document.querySelectorAll(".btn-approve").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.id;
        await cambiarEstado(id, "confirmada");
      });
    });

    document.querySelectorAll(".btn-cancel").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.id;
        await cambiarEstado(id, "cancelada");
      });
    });
  }

  async function cambiarEstado(id, estado) {
    try {
      await updateAppointmentStatus(id, estado);

      Swal.fire({
        icon: "success",
        title: "Estado actualizado",
        text: `La cita fue marcada como ${estado}`,
        timer: 2000,
        showConfirmButton: false
      });

      cargarCitas();

    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message
      });
    }
  }

  cargarCitas();
});
