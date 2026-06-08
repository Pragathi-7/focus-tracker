import { useNavigate } from "react-router-dom";
import FocusTimer from "../components/dashboard/FocusTimer";

function FocusPage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F8F6FF",
        padding: "40px",
      }}
    >
      <button
        onClick={() => navigate("/")}
        style={{
          background: "#FFDDEE",
          border: "none",
          padding: "12px 20px",
          borderRadius: "12px",
          cursor: "pointer",
          fontWeight: "600",
          marginBottom: "25px",
        }}
      >
        ← Back to Dashboard
      </button>

      <div
        style={{
          background: "white",
          borderRadius: "25px",
          padding: "35px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#444",
            marginBottom: "10px",
          }}
        >
          🎯 Deep Focus Session
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#777",
            marginBottom: "30px",
          }}
        >
          Stay focused. Every completed session adds to your daily focus time.
        </p>

        <FocusTimer />
      </div>
    </div>
  );
}

export default FocusPage;