// api.js — funciones reutilizables
async function apiRequest(endpoint, options = {}) {
  const url = `${CONFIG.API_BASE_URL}${endpoint}`;
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      // 'Authorization': 'Bearer ...' ← añadir si usas JWT luego
    }
  };

  const config = {
    ...defaultOptions,
    ...options,
    headers: { ...defaultOptions.headers, ...options.headers }
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `Error ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error(`[API ERROR] ${endpoint}:`, error);
    throw error;
  }
}

// Ejemplos de helpers específicos:
async function registerUser(userData) {
  return apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData)
  });
}

async function loginUser(credentials) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  });
}

// AQUI TERMINAN LOS HERLPERS DE LAS CITAS

// helpers de el endpoint cita
  async function getAppointments() {
  return apiRequest('/appointments', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${localStorage.getItem("authToken")}`
    }
  });
}

async function updateAppointmentStatus(id, status) {
  return apiRequest(`/appointments/${id}/status`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${localStorage.getItem("authToken")}`
    },
    body: JSON.stringify({ status })
  });
}