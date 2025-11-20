import { useState, useEffect } from "react";
import "./App.css";

export default function MemberCard({ name, resetSignal }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(0);
  }, [resetSignal]);

  return (
    <div className="card">
      <h2>{name}</h2>
      <p className="feedback">Feedback: {count}</p>

      <button className="btn" onClick={() => setCount(count + 1)}>
        👍 Give Feedback
      </button>
    </div>
  );
}
