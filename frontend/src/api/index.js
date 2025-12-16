const API_URL = "http://localhost:5173"; // ajuste se sua porta for diferente

// 🔹 Buscar todos os eventos
export async function getEvents() {
  const response = await fetch(`${API_URL}/events`);
  return response.json();
}

// 🔹 Buscar evento por ID
export async function getEvent(id) {
  const response = await fetch(`${API_URL}/events/${id}`);
  return response.json();
}

// 🔹 Buscar eventos pelo termo de pesquisa
export async function searchEvents(query) {
  const response = await fetch(`${API_URL}/events/search?q=${query}`);
  return response.json();
}

// 🔹 Criar ticket (compra)
export async function createTicket(ticketData) {
  const response = await fetch(`${API_URL}/tickets`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(ticketData),
  });

  return response.json();
}
export async function register(userData) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData)
  });
  return res.json();
}
