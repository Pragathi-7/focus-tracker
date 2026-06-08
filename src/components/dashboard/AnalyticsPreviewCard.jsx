import Card from "../common/Card";
import { useNavigate } from "react-router-dom";

function AnalyticsPreviewCard() {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate("/analytics")}
      style={{
        cursor: "pointer",
      }}
    >
      <Card title="📊 Weekly Analysis">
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
            📈
          </div>

          <h3
            style={{
              margin: "10px 0 5px",
            }}
          >
            View Analytics
          </h3>

          <p
            style={{
              color: "#666",
              margin: 0,
            }}
          >
            Detailed productivity reports
          </p>
        </div>
      </Card>
    </div>
  );
}

export default AnalyticsPreviewCard;