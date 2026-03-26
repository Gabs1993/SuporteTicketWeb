import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5240", 
  //baseURL: "http://localhost:5000"
});

export async function getTickets() {
  const response = await api.get("/tickets");
  return response.data.data; 
}

export async function getTicketById(id) {
  const response = await api.get(`/tickets/${id}`);
  return response.data;
}

export async function updateTicketStatus(id, status) {
  await api.put(`/tickets/${id}/status`, {
    status,
  });
}

export async function createTicket(ticket) {
  const response = await api.post("/tickets", {
    titulo: ticket.title,
    descricao: ticket.description,
  });

  return response.data;
}

export async function updateTicket(id, ticket) {
  await api.put(`/tickets/${id}`, {
    titulo: ticket.title,
    descricao: ticket.description,
  });
}

export async function deleteTicket(id) {
  await api.delete(`/tickets/${id}`);
}

