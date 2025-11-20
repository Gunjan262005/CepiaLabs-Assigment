import React from "react";

export default function Settings() {
  return (
    <div className="card">
      <h2>Settings</h2>
      <p>Adjust your preferences here (demo page).</p>
      <div>
        <label className="label"><input type="checkbox" /> Enable notifications</label>
      </div>
    </div>
  );
}
