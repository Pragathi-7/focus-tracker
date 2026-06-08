import { useNavigate } from "react-router-dom";
import Card from "../common/Card";

function WeeklyAnalysis() {
  const navigate = useNavigate();

  return (
    <div
      onClick={() =>
        navigate("/analytics")
      }
      style={{
        cursor: "pointer",
      }}
    >
      <Card title="📊 Weekly Analysis">
        <div
          style={{
            textAlign: "center",
            padding: "50px",
          }}
        >
          <h2>
            Click to Open Analytics
          </h2>
        </div>
      </Card>
    </div>
  );
}

export default WeeklyAnalysis;