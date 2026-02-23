import React from "react";

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <div style={styles.item}>
      <span
        onClick={() => toggleTodo(todo.id)}
        style={{
          ...styles.text,
          textDecoration: todo.completed ? "line-through" : "none",
          color: todo.completed ? "#888" : "#000",
        }}
      >
        {todo.text}
      </span>

      <button onClick={() => deleteTodo(todo.id)} style={styles.deleteBtn}>
        Delete
      </button>
    </div>
  );
}

const styles = {
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px",
    borderBottom: "1px solid #ddd",
  },
  text: {
    cursor: "pointer",
    flex: 1,
  },
  deleteBtn: {
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "4px",
    padding: "5px 8px",
    cursor: "pointer",
  },
};

export default TodoItem;
