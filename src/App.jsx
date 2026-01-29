import React, { useState, useEffect, useRef } from "react";

function App() {
  const [todo, setTodo] = useState("");
  const [date, setDate] = useState("");
  const [data, setData] = useState([]);

  // ✅ Load from localStorage
useEffect(() => {
  const storedTodos = JSON.parse(localStorage.getItem("todos"));
  if (storedTodos && storedTodos.length > 0) {
    setData(storedTodos);
  }
}, []);

// ✅ Save to localStorage (skip first render)
const isFirstRender = useRef(true);

useEffect(() => {
  if (isFirstRender.current) {
    isFirstRender.current = false;
    return;
  }
  localStorage.setItem("todos", JSON.stringify(data));
}, [data]);

  const saveData = () => {
    if (!todo.trim() || !date) {
      alert("Please enter both a todo and a date!");
      return;
    }

    const newData = {
      id: Date.now(),
      todo: todo.trim(),
      date,
    };

    const updatedData = [...data, newData].sort(
      (a, b) => new Date(a.date) - new Date(b.date),
    );

    setData(updatedData);
    setTodo("");
    setDate("");
  };

  const deleteTodo = (id) => {
    setData(data.filter((item) => item.id !== id));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") saveData();
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "600px",
        margin: "0 auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {" "}
      <h1 style={{ textAlign: "center", color: "#333" }}>📝 Todo App</h1>{" "}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "30px",
          flexWrap: "wrap",
        }}
      >
        {" "}
        <input
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          onKeyPress={handleKeyPress}
          style={{
            flex: "1",
            minWidth: "200px",
            padding: "10px",
            border: "2px solid #ddd",
            borderRadius: "5px",
            fontSize: "14px",
          }}
          type="text"
          placeholder="Enter todo here"
        />{" "}
        <input
          value={date}
          onChange={(e) => setDate(e.target.value)}
          onKeyPress={handleKeyPress}
          style={{
            padding: "10px",
            border: "2px solid #ddd",
            borderRadius: "5px",
            fontSize: "14px",
          }}
          type="date"
        />{" "}
        <button
          onClick={saveData}
          style={{
            padding: "10px 20px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "bold",
          }}
        >
          {" "}
          Add{" "}
        </button>{" "}
      </div>{" "}
      {data.length === 0 && (
        <p
          style={{
            textAlign: "center",
            color: "#999",
            fontSize: "16px",
            padding: "40px",
          }}
        >
          {" "}
          No todos yet! Add one to get started.{" "}
        </p>
      )}{" "}
      {data.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px",
            marginBottom: "10px",
            backgroundColor: "#f9f9f9",
            border: "1px solid #e0e0e0",
            borderRadius: "8px",
            transition: "transform 0.2s",
          }}
        >
          {" "}
          <div style={{ flex: 1 }}>
            {" "}
            <div
              style={{
                fontSize: "16px",
                fontWeight: "500",
                color: "#333",
                marginBottom: "5px",
              }}
            >
              {" "}
              {item.todo}{" "}
            </div>{" "}
            <div style={{ fontSize: "13px", color: "#666" }}>
              {" "}
              📅{" "}
              {new Date(item.date).toLocaleDateString("en-US", {
                weekday: "short",
                year: "numeric",
                month: "short",
                day: "numeric",
              })}{" "}
            </div>{" "}
          </div>{" "}
          <button
            onClick={() => deleteTodo(item.id)}
            style={{
              padding: "8px 15px",
              backgroundColor: "#f44336",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "13px",
            }}
          >
            {" "}
            Delete{" "}
          </button>{" "}
        </div>
      ))}{" "}
    </div>
  );
}

export default App;
