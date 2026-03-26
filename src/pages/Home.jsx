import { useState, useEffect } from "react";
import Column from "../components/Column";
import TicketModal from "../components/TicketModal";
import Button from "@mui/material/Button";
import TicketItem from "../components/TicketItem";
import { DndContext } from "@dnd-kit/core";
import {
  getTickets,
  updateTicketStatus,
  createTicket,
  deleteTicket,
  updateTicket,
  getTicketById,
} from "../services/Api";
import { Alert, Snackbar } from "@mui/material";


function mapStatus(status) {
  switch (status) {
    case 0: return "OPEN";
    case 1: return "IN_PROGRESS";
    case 2: return "DONE";
    default: return "OPEN";
  }
}

function mapTicket(t) {
  return {
    id: t.id,
    title: t.titulo,
    description: t.descricao,
    createdAt: t.dataCriada,
    status: mapStatus(t.status),
  };
}

export default function Home() {
  const [open, setOpen] = useState(false);
  const [tickets, setTickets] = useState([]);
  const [ticketToEdit, setTicketToEdit] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);


  async function handleDragEnd(event) {
    const { active, over } = event;

    if (!over) return;

    const ticketId = active.id;
    const newStatus = over.id;

    const ticket = tickets.find(t => t.id === ticketId);

    if (ticket.status === "DONE") return;

    setTickets(prev =>
      prev.map(t =>
        t.id === ticketId
          ? { ...t, status: newStatus }
          : t
      )
    );
    try {
      await updateTicketStatus(
        ticketId,
        mapStatusToNumber(newStatus)
      );
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
      loadTickets();
    }
  }

  function mapStatusToNumber(status) {
    switch (status) {
      case "OPEN": return 0;
      case "IN_PROGRESS": return 1;
      case "DONE": return 2;
      default: return 0;
    }
  }

  async function handleCreate(ticket) {
    try {
      setErrorMessage("");

      const created = await createTicket(ticket);
      const mapped = mapTicket(created);

      setTickets((prev) => [...prev, mapped]);

      setSuccessMessage("Ticket criado com sucesso!");
      setOpenSnackbar(true);

      setOpen(false);
    } catch (error) {
      const message =
        error.response?.data?.message || "Erro ao criar ticket";

      setErrorMessage(message);
      console.error("Erro ao criar ticket:", error);
    }
  }

  async function handleEdit(id) {
    try {
      const ticket = await getTicketById(id);
      const mapped = mapTicket(ticket);

      setTicketToEdit(mapped);
      setOpen(true);
    } catch (error) {
      console.error("Erro ao buscar ticket:", error);
    }
  }

  async function handleUpdate(id, updatedTicket) {
    try {
      setErrorMessage("");

      await updateTicket(id, updatedTicket);

      setTickets((prev) =>
        prev.map((ticket) =>
          ticket.id === id
            ? { ...ticket, ...updatedTicket }
            : ticket
        )
      );

      setOpen(false);
      setTicketToEdit(null);
    } catch (error) {
      const message = getApiErrorMessage(error, "Erro ao atualizar ticket");
      setErrorMessage(message);

      setErrorMessage(message);
      console.error("Erro ao atualizar ticket:", error);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Deseja excluir este ticket?")) return;

    try {
      await deleteTicket(id);

      setTickets(prev => prev.filter(t => t.id !== id));

      setSuccessMessage("Ticket excluído com sucesso!");
      setOpenSnackbar(true);
    } catch (error) {
      console.error("Erro ao deletar:", error);
    }
  }

  function getApiErrorMessage(error, fallbackMessage) {
    const data = error.response?.data;

    if (!data) {
      return fallbackMessage;
    }

    if (data.message) {
      return data.message;
    }

    if (data.errors) {
      const firstField = Object.keys(data.errors)[0];
      const firstError = data.errors[firstField]?.[0];

      if (firstError) {
        return firstError;
      }
    }

    if (data.title) {
      return data.title;
    }

    return fallbackMessage;
  }

  useEffect(() => {
    loadTickets();
  }, []);

  async function loadTickets() {
    const data = await getTickets();

    const mapped = data.map(mapTicket);

    setTickets(mapped);
  }

  return (
    <>
      <DndContext onDragEnd={handleDragEnd}>
        <div style={styles.board}>
          <Column
            id="OPEN"
            title="Aberto"
            action={
              <Button
                variant="contained"
                size="small"
                onClick={() => setOpen(true)}
              >
                +
              </Button>
            }
          >
            {tickets
              .filter(ticket => ticket.status === "OPEN")
              .map(ticket => (
                <TicketItem
                  key={ticket.id}
                  ticket={ticket}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                />
              ))}
          </Column>

          <Column id="IN_PROGRESS" title="Em andamento">
            {tickets
              .filter(t => t.status === "IN_PROGRESS")
              .map(ticket => (
                <TicketItem
                  key={ticket.id}
                  ticket={ticket}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                />
              ))}
          </Column>

          <Column id="DONE" title="Concluído">
            {tickets
              .filter(t => t.status === "DONE")
              .map(ticket => (
                <TicketItem
                  key={ticket.id}
                  ticket={ticket}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                />
              ))}
          </Column>
        </div>
      </DndContext>

      <TicketModal
        open={open}
        onClose={() => {
          setOpen(false);
          setTicketToEdit(null);
          setErrorMessage("");
        }}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
        ticketToEdit={ticketToEdit}
        errorMessage={errorMessage}
      />
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => {
          setOpenSnackbar(false);
          setSuccessMessage("");
        }}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => {
            setOpenSnackbar(false);
            setSuccessMessage("");
          }}
          severity="success"
          sx={{ width: "100%" }}
        >
          {successMessage}
        </Alert>
      </Snackbar>
    </>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "center",
    marginTop: 20,
  },

  board: {
    display: "flex",
    gap: 20,
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: 40,
  },
};