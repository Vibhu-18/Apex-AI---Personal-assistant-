import { useState } from "react";

function Settings() {
  const [model, setModel] = useState("phi3");
  const [voice, setVoice] = useState(true);

  const saveSettings = () => {
    localStorage.setItem("model", model);
    localStorage.setItem("voice", voice);

    alert("Settings Saved ✅");
  };

  return (
    <div
      style={{
        padding: "30px",
        color: "white",
        width: "100%",
      }}
    >
      <h1>⚙️ Settings</h1>

      <h3>AI Model</h3>

      <select
        value={model}
        onChange={(e) => setModel(e.target.value)}
        style={{
          padding: "10px",
          marginBottom: "20px",
        }}
      >
        <option value="phi3">Phi-3</option>
        <option value="llama3.2">Llama 3.2</option>
      </select>

      <h3>Voice Responses</h3>

      <input
        type="checkbox"
        checked={voice}
        onChange={() => setVoice(!voice)}
      />

      <span style={{ marginLeft: "10px" }}>
        Enable AI Voice
      </span>

      <br />
      <br />

      <button
        onClick={saveSettings}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Save Settings
      </button>
    </div>
  );
}

export default Settings;