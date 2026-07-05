import { useState } from "react";

function RoadmapGenerator() {
  const [goal, setGoal] = useState("");
  const [roadmap, setRoadmap] = useState("");

  const generateRoadmap = async () => {
    const userId = localStorage.getItem("name").toLowerCase();


const res = await fetch(
  `http://127.0.0.1:8000/roadmap/${userId}/${encodeURIComponent(goal)}`
);

    const data = await res.json();

    setRoadmap(data.response);
  };

  return (
    <div style={{ flex: 1, padding: "30px" }}>
      <h1>🛣️ Roadmap Generator</h1>

      <input
        type="text"
        placeholder="Enter goal..."
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />

      <button onClick={generateRoadmap}>
        Generate Roadmap
      </button>

    <div
        style={{
            marginTop: "20px",
            background: "#1f2937",
            padding: "20px",
            borderRadius: "10px",
            whiteSpace: "pre-wrap",
            overflowWrap: "break-word",
            wordWrap: "break-word",
            maxWidth: "100%",
        }}
    >
        {roadmap}
    </div>
    </div>
  );
}

export default RoadmapGenerator;