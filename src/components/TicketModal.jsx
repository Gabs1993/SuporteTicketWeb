import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Alert,
} from "@mui/material";

export default function TicketModal({ open, onClose, onCreate, onUpdate, ticketToEdit, errorMessage }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const isEditMode = !!ticketToEdit;

  useEffect(() => {
    if (ticketToEdit) {
      setTitle(ticketToEdit.title ?? "");
      setDescription(ticketToEdit.description ?? "");
    } else {
      setTitle("");
      setDescription("");
    }
  }, [ticketToEdit, open]);

  
  async function handleSubmit() {
    const ticketData = {
      title,
      description,
    };

    if (ticketToEdit) {
      await onUpdate(ticketToEdit.id, ticketData);
    } else {
      await onCreate(ticketData);
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {isEditMode ? "Editar Ticket" : "Novo Ticket"}
      </DialogTitle>

      <DialogContent>
        {errorMessage && (
          <Alert severity="error" sx={{ mt: 1 }}>
            {errorMessage}
          </Alert>
        )}

        <TextField
          label="Título"
          fullWidth
          margin="normal"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <TextField
          label="Descrição"
          fullWidth
          multiline
          rows={4}
          margin="normal"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>

        <Button variant="contained" onClick={handleSubmit}>
          {isEditMode ? "Salvar" : "Criar"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}