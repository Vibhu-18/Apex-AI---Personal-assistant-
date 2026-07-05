import { useState } from "react";
import ReactMarkdown from "react-markdown";

function PDFUpload() {
  const [question, setQuestion] = useState("");
  const [status, setStatus] = useState("");
  const [chatHistory, setChatHistory] = useState([]);

  const handleUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch(
      "http://127.0.0.1:8000/upload-pdf",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();

    setStatus(
      `✅ PDF Uploaded Successfully (${data.characters} characters extracted)`
    );
  };

  const askPDF = async () => {
    if (!question.trim()) return;

    const currentQuestion = question;

    setQuestion("");

    const res = await fetch(
      `http://127.0.0.1:8000/chat-pdf/${encodeURIComponent(currentQuestion)}`
    );

    const data = await res.json();

    setChatHistory((prev) => [
      ...prev,
      {
        question: currentQuestion,
        answer: data.response,
      },
    ]);
  };

  return (
    <div
      style={{
        flex: 1,
        padding: "30px",
        background: "#111827",
        color: "white",
        minHeight: "100vh",
      }}
    >
      <h1>📄 AI PDF Tutor</h1>

      <input
        type="file"
        accept=".pdf"
        onChange={handleUpload}
      />

      <div
        style={{
          marginTop: "15px",
          color: "#22c55e",
          fontWeight: "bold",
        }}
      >
        {status}
      </div>

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          gap: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Ask question from PDF..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: "8px",
            background: "#1f2937",
            color: "white",
            border: "1px solid #374151",
          }}
        />

        <button
          onClick={askPDF}
          style={{
            padding: "12px 20px",
            borderRadius: "8px",
            background: "#2563eb",
            color: "white",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Ask PDF
        </button>
      </div>

      <div
        style={{
          marginTop: "30px",
        }}
      >
        {chatHistory.length === 0 ? (
          <div
            style={{
              background: "#1f2937",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            Upload a PDF and ask questions.
          </div>
        ) : (
          chatHistory.map((chat, index) => (
            <div
              key={index}
              style={{
                marginBottom: "25px",
              }}
            >
              <div
                style={{
                  background: "#2563eb",
                  padding: "12px",
                  borderRadius: "10px",
                  marginBottom: "10px",
                }}
              >
                <strong>You:</strong> {chat.question}
              </div>

              <div
                style={{
                  background: "#1f2937",
                  padding: "20px",
                  borderRadius: "10px",
                }}
              >
                <strong>AI:</strong>

                <ReactMarkdown>
                  {chat.answer}
                </ReactMarkdown>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default PDFUpload;