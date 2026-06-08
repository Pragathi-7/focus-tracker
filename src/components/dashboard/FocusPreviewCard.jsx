import Card from "../common/Card";
import { useNavigate } from "react-router-dom";

function FocusPreviewCard() {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate("/focus")}
      style={{
        cursor: "pointer",
      }}
    >
      <Card title="🎯 Focus Timer">
        <div
          style={{
            textAlign: "center",
            height: "140px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontSize: "55px",
            }}
          >
            ⏰
          </div>

          <h3
            style={{
              margin: "10px 0 5px",
            }}
          >
            Open Focus Mode
          </h3>

          <p
            style={{
              color: "#666",
              margin: 0,
            }}
          >
            Start a productive session
          </p>
        </div>
      </Card>
    </div>
  );
}

export default FocusPreviewCard;