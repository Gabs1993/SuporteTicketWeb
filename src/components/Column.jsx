import { useDroppable } from "@dnd-kit/core";

export default function Column({ title, children, action, id }) {
  const { setNodeRef } = useDroppable({
    id, // 🔥 importante
  });

  return (
    <div style={styles.column}>
      <div style={styles.header}>
        <h2>{title}</h2>
        {action}
      </div>

      <div ref={setNodeRef} style={styles.content}>
        {children}
      </div>
    </div>
  );
}

const styles = {
  column: {
    width: 500,
    minHeight: 800,
    background: "#ffffffff",
    borderRadius: 8,
    padding: 12,
    display: "flex",
    flexDirection: "column",
  },

  header: {
    display: "flex",
    justifyContent: "space-between", // 🔥 chave aqui
    alignItems: "center",
    marginBottom: 10,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
    Textalign: "center",
  },

  content: {
    flex: 1,
    background: "#e2e4e6",
    borderRadius: 6,
    padding: 8,
  },
};