import React from "react";

function TodoCount({ todos }) {
  const remaining = todos.filter((todo) => !todo.completed).length;

  return (
    <div style={styles.container}>
      {remaining} {remaining === 1 ? "task" : "tasks"} remaining
    </div>
  );
}

const styles = {
  container: {
    marginTop: "15px",
    fontSize: "14px",
    color: "#555",
  },
};

export default TodoCount;
