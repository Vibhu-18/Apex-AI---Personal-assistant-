import { useState } from "react";

function Profile() {
  const [name, setName] = useState(
    localStorage.getItem("name") || ""
  );

  const [goal, setGoal] = useState(
    localStorage.getItem("goal") || ""
  );

  const [status, setStatus] = useState(
    localStorage.getItem("status") || ""
  );

  const [skills, setSkills] = useState(
    localStorage.getItem("skills") || ""
  );

  const [interests, setInterests] = useState(
    localStorage.getItem("interests") || ""
  );

  const [learningPreference, setLearningPreference] = useState(
    localStorage.getItem("learningPreference") || ""
  );

  const saveProfile = async () => {
    try {
  
      const userId = name.toLowerCase().trim();

localStorage.setItem("userId", userId);

localStorage.setItem("name", name);
localStorage.setItem("goal", goal);
localStorage.setItem("status", status);
localStorage.setItem("skills", skills);
localStorage.setItem("interests", interests);
localStorage.setItem(
  "learningPreference",
  learningPreference
);
  
      


const memoryText =
`
Name: ${name}
Goal: ${goal}
Status: ${status}
Skills: ${skills}
Interests: ${interests}
Learning Preference: ${learningPreference}
`;


const response = await fetch(
  `http://127.0.0.1:8000/save-memory/${userId}/${encodeURIComponent(memoryText)}`
);


const data = await response.json();


console.log("Memory Response:", data);


alert(
  "Profile Saved Successfully ✅\nAI Memory Updated 🧠"
);
  
      
  
     console.log("Memory Response:", data);
  
      alert(
        "Profile Saved Successfully ✅"
      );
  
    } catch (error) {
  
      console.error(error);
  
      alert(
        "Memory Save Failed ❌"
      );
    }
  };
  

  return (
    <div
      style={{
        padding: "30px",
        width: "100%",
        color: "white",
      }}
    >
      <h1>👤 Profile</h1>

      <h3>Name</h3>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        style={{
          width: "350px",
          padding: "10px",
          marginBottom: "20px",
        }}
      />

      <h3>🎯 Career Goal</h3>

      <input
        type="text"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        placeholder="AI Engineer, IAS Officer, Data Scientist..."
        style={{
          width: "350px",
          padding: "10px",
          marginBottom: "20px",
        }}
      />

      <h3>📍 Current Status</h3>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        style={{
          width: "370px",
          padding: "10px",
          marginBottom: "20px",
        }}
      >
        <option value="">Select Status</option>
        <option value="School Student">
          School Student
        </option>
        <option value="College Student">
          College Student
        </option>
        <option value="Working Professional">
          Working Professional
        </option>
        <option value="Job Seeker">
          Job Seeker
        </option>
        <option value="Teacher">
          Teacher
        </option>
        <option value="Other">
          Other
        </option>
      </select>

      <h3>🛠 Skills & Expertise</h3>

      <textarea
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
        placeholder="Python, React, AI, Communication, Leadership..."
        rows="4"
        style={{
          width: "450px",
          padding: "10px",
          marginBottom: "20px",
        }}
      />

      <h3>❤️ Interests</h3>

      <textarea
        value={interests}
        onChange={(e) => setInterests(e.target.value)}
        placeholder="AI Agents, LLMs, Computer Vision, Robotics..."
        rows="4"
        style={{
          width: "450px",
          padding: "10px",
          marginBottom: "20px",
        }}
      />

      <h3>📚 Learning Preference</h3>

      <select
        value={learningPreference}
        onChange={(e) =>
          setLearningPreference(e.target.value)
        }
        style={{
          width: "370px",
          padding: "10px",
          marginBottom: "20px",
        }}
      >
        <option value="">Select Preference</option>
        <option value="Videos">
          Videos
        </option>
        <option value="Reading">
          Reading
        </option>
        <option value="Projects">
          Projects
        </option>
        <option value="Videos + Projects">
          Videos + Projects
        </option>
        <option value="Reading + Projects">
          Reading + Projects
        </option>
      </select>

      <br />

      <button
        onClick={saveProfile}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
          borderRadius: "8px",
        }}
      >
        Save Profile
      </button>

      <hr
        style={{
          marginTop: "30px",
          marginBottom: "20px",
        }}
      />

      <h2>📄 Saved Profile</h2>

      <p><b>Name:</b> {name}</p>

      <p><b>Career Goal:</b> {goal}</p>

      <p><b>Current Status:</b> {status}</p>

      <p><b>Skills:</b> {skills}</p>

      <p><b>Interests:</b> {interests}</p>

      <p>
        <b>Learning Preference:</b>{" "}
        {learningPreference}
      </p>
    </div>
  );
}

export default Profile;