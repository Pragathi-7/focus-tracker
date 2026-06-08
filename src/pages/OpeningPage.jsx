import { useState } from "react";

function OpeningPage() {
  const [name, setName] = useState("");

  const handleContinue = () => {
    if (!name.trim()) return;

    localStorage.setItem("username", name);
    window.location.reload();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F4EEFF",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "25px",
          width: "400px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <h1>👋 Welcome</h1>

        <h3>How would you like to be referred to in this app?</h3>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "90%",
            padding: "15px",
            marginTop: "20px",
            borderRadius: "12px",
            border: "1px solid #ddd",
            fontSize: "16px",
          }}
        />

        <button
          onClick={handleContinue}
          style={{
            marginTop: "25px",
            padding: "12px 25px",
            border: "none",
            borderRadius: "12px",
            background: "#A7D8FF",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export default OpeningPage;