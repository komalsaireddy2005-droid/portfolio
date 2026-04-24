import React from "react";

function Projects() {
  return (
    <div className="container">
      <h1>My Projects</h1>

      <div className="project">
        <h3>OPSD Power Desk</h3>
        <p>
          Day-ahead load forecasting & anomaly detection system using time-series modeling.
        </p>
        <a href="https://github.com/komalsaireddy2005-droid" target="_blank">
          View Code
        </a>
      </div>

      <div className="project">
        <h3>3D Game Prototype</h3>
        <p>
          Built using Unity3D and C# applying OOP concepts.
        </p>
        <a href="https://github.com/komalsaireddy2005-droid" target="_blank">
          View Code
        </a>
      </div>
    </div>
  );
}

export default Projects;