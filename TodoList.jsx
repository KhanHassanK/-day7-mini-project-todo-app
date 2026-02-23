import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, toggleTodo, deleteTodo }) {
  return (
    <div style={styles.list}>
      {todos.length === 0 ? (
        <p style={styles.empty}>No tasks available</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
          />
        ))
      )}
    </div>
  );
}

const styles = {
  list: {
    marginTop: "20px",
    borderTop: "1px solid #ddd",
  },
  empty: {
    textAlign: "center",
    padding: "15px",
    color: "#777",
  },
};

export default TodoList;
