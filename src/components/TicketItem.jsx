import { useDraggable } from "@dnd-kit/core";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import IconButton from "@mui/material/IconButton";
import Box from '@mui/material/Box';

export default function TicketItem({ ticket, onDelete, onEdit }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: ticket.id,
  });

  const style = {
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined,
    ...styles.card,
  };

  return (
    <div ref={setNodeRef} {...listeners} {...attributes} style={style}>
      <div style={styles.container}>
        <div style={styles.content}>
          <div style={styles.header}>
            <h3>{ticket.title}</h3>
          </div>

          <p>{ticket.description}</p>
          <span style={styles.date}>{formatDate(ticket.createdAt)}</span>
        </div>

        <div style={styles.actions}>
          <IconButton
            size="small"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onDelete(ticket.id);
            }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>

          <IconButton
            size="small"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onEdit(ticket.id);
            }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        </div>
      </div>
    </div>
  );
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("pt-BR");
}

const styles = {
  card: {
    background: "#fff",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
  },

  container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },

  content: {
    flex: 1,
  },

  header: {
    marginBottom: 8,
  },

  actions: {
    display: "flex",
    alignItems: "center",
    gap: 4,
  },

  date: {
    fontSize: 12,
    color: "#666",
  },
};