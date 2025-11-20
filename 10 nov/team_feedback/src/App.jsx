import { useState } from "react";
import MemberCard from "./MemberCard";
import "./App.css";

export default function App() {
  const team = ["Aman", "Priya", "Rahul", "Sneha"];

  const [resetSignal, setResetSignal] = useState(0);

  const resetAll = () => {
    setResetSignal(resetSignal + 1);
  };

  return (
    <div className="container">
      <h1>Team Feedback Board</h1>

      <div className="card-container">
        {team.map((member) => (
          <MemberCard 
            key={member} 
            name={member} 
            resetSignal={resetSignal}
          />
        ))}
      </div>

      <button className="reset-btn" onClick={resetAll}>
        🔄 Reset All
      </button>
    </div>
  );
}
