import { useState, useEffect } from "react";

function VoiceInput() {       

  const [text, setText] = useState("");
  const [reply, setReply] = useState("");
  const [status, setStatus] = useState("Idle");
  const [listening, setListening] = useState(false);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();            
    };
  }, []);

  // =======================
  // START LISTENING
  // =======================

  const startListening = () => {

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Please use Google Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setListening(true);
      setStatus("Listening 🎙️");
    };

    recognition.onresult = (event) => {

      const voiceText = event.results[0][0].transcript;

      console.log("Voice:", voiceText);

      setText(voiceText);

      setListening(false);

      setStatus("Thinking 🤖");

      sendVoice(voiceText);
    };

    recognition.onerror = (event) => {

      console.log("Speech Error:", event.error);

      setListening(false);

      if (event.error === "not-allowed") {
        setStatus("🎤 Microphone Permission Denied");
      }

      else if (event.error === "no-speech") {
        setStatus("😕 No Speech Detected");
      }

      else if (event.error === "network") {
        setStatus("🌐 Network Error");
      }

      else {
        setStatus("Voice Error ❌");
      }

    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.start();
  };

  // =======================
  // SEND TO BACKEND
  // =======================

  const sendVoice = async (question) => {

    try {

      const userId =
        localStorage.getItem("userId") || "default";

      const res = await fetch(
        `http://127.0.0.1:8000/chat/${userId}/${encodeURIComponent(question)}`
      );

      if (!res.ok) {
        throw new Error(`HTTP Error ${res.status}`);
      }

      const data = await res.json();

      let answer = data.response || "Sorry, I couldn't understand.";

      answer = answer
        .replace(/User memory:[\s\S]*/i, "")
        .replace(/memory:[\s\S]*/i, "")
        .replace(/Rules:[\s\S]*/i, "")
        .replace(/Instruction:[\s\S]*/i, "")
        .replace(/System:[\s\S]*/i, "")
        .replace(/User message:[\s\S]*/i, "")
        .replace(/Reply Style:[\s\S]*/i, "")
        .replace(/---[\s\S]*/g, "")
        .trim();

      setReply(answer);

      speak(answer);

      setStatus("Completed ✅");

    }

    catch (err) {

      console.error(err);

      setReply("Couldn't connect to APEX AI.");   

      setStatus("Backend Error ❌");

    }

  };

  // =======================
  // SPEAK
  // =======================

  const speak = (txt) => {

    window.speechSynthesis.cancel();

    let cleanText = txt
      .replace(/APEX AI/gi, "Apex")
      .replace(/🤖|😊|🙂|👋|🚀|⚡|❤️|✔️|❌/g, "")
      .replace(/\*/g, "")
      .replace(/#/g, "")
      .trim();

    const speech = new SpeechSynthesisUtterance(cleanText);

    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);

  };

  // =======================
  // STOP
  // =======================

  const stopVoice = () => {

    window.speechSynthesis.cancel();

    setStatus("Stopped ⏹️");

  };

  // =======================
  // UI
  // =======================

  return (

    <div
      style={{
        padding: "30px",
        color: "white"
      }}
    >

      <h1>🎙️ APEX AI Voice Mode</h1>

      +<p>Speak naturally, APEX listens ⚡</p>,

      <button
        onClick={startListening}
        style={{
          padding: "12px",
          background: "#16a34a",
          color: "white",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer"
        }}
      >
        {listening ? "🎙️ Listening..." : "🎤 Talk"}
      </button>

      <button
        onClick={stopVoice}
        style={{
          marginLeft: "15px",
          padding: "12px",
          background: "#dc2626",
          color: "white",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer"
        }}
      >
        ⏹️ Stop
      </button>

      <h3 style={{ marginTop: "30px" }}>
        🔊 Status
      </h3>

      <p>{status}</p>

      <h3>🗣️ You said</h3>

      <div
        style={{
          background: "#1f2937",
          padding: "15px",
          borderRadius: "12px"
        }}
      >
        {text || "Waiting..."}
      </div>

      <h3 style={{ marginTop: "25px" }}>
        🤖 APEX Reply
      </h3>

      <div
        style={{
          background: "#111827",
          padding: "20px",
          borderRadius: "15px",
          lineHeight: "1.6"
        }}
      >
        {reply || "Ready 🚀"}
      </div>

    </div>

  );

}

export default VoiceInput; 