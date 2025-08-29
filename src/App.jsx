import { useState } from "react";

function Welcome({ name }) {
  return (
    <h2 style={{ fontSize: "24px", fontWeight: "bold", color: "blue" }}>
      Hello, {name}! 👋 Welcome to React.
    </h2>
  );
}

export default function App() {
  const [name, setName] = useState("Developer");

  return (
    <div style={{ textAlign: "center" }}>
      <Welcome name={name} />

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        style={{
          marginTop: "20px",
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      />
    </div>
  );
}
