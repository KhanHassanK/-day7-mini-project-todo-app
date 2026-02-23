import React from "react";

function FilterButtons({ filter, setFilter }) {
  return (
    <div style={styles.container}>
      <button
        onClick={() => setFilter("all")}
        style={filter === "all" ? styles.activeBtn : styles.button}
      >
        All
      </button>

      <button
        onClick={() => setFilter("active")}
        style={filter === "active" ? styles.activeBtn : styles.button}
      >
        Active
      </button>

      <button
        onClick={() => setFilter("completed")}
        style={filter === "completed" ? styles.activeBtn : styles.button}
      >
        Completed
      </button>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginTop: "20px",
  },
  button: {
    padding: "6px 12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    background: "#f4f4f4",
    cursor: "pointer",
  },
  activeBtn: {
    padding: "6px 12px",
    borderRadius: "6px",
    border: "1px solid #4CAF50",
    background: "#4CAF50",
    color: "white",
    cursor: "pointer",
  },
};

export default FilterButtons;
