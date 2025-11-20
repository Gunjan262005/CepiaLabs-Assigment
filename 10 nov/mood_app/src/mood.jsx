import { useState } from "react";

function Mood({ name }) {
  const [mood, setMood] = useState("Happy 😃");

  function changeMood() {
    setMood(mood === "Happy 😃" ? "Sad 😞" : "Happy 😃");
  }

  return (
    <div
      style={{
        textAlign: "center",
        padding: "30px",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(255, 255, 255, 1)",
        width: "300px"
      }}
    >
      <h2>Hello, {name}! 👋</h2>
      <h3>Your mood: {mood}</h3>

      <button
        onClick={changeMood}
        style={{
          marginTop: "15px",
          padding: "10px 20px",
          backgroundColor: "#4A90E2",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Change Mood
      </button>
    </div>
  );
}

export default Mood;
