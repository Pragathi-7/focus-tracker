import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function AnalyticsPage() {
  const navigate = useNavigate();

  const analytics =
    JSON.parse(
      localStorage.getItem("weeklyAnalytics")
    ) || {};

  const weekdays = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun",
  ];

  const focusData = weekdays.map((day) => ({
    day,
    focusTime: 0,
  }));

  const completionData = weekdays.map((day) => ({
    day,
    percentage: 0,
  }));

  Object.entries(analytics).forEach(
    ([date, data]) => {
      const dayIndex =
        (new Date(date).getDay() + 6) % 7;

      focusData[dayIndex].focusTime =
        data.focusTime || 0;

      completionData[dayIndex].percentage =
        data.completionPercentage || 0;
    }
  );

  const totalFocus = focusData.reduce(
    (sum, item) => sum + item.focusTime,
    0
  );

  const avgFocus = Math.round(
    totalFocus / 7
  );

  const avgCompletion = Math.round(
    completionData.reduce(
      (sum, item) => sum + item.percentage,
      0
    ) / 7
  );

  const bestFocusDay =
    focusData.reduce((a, b) =>
      a.focusTime > b.focusTime ? a : b
    ).day;

  const streak =
    Number(localStorage.getItem("streak")) || 0;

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
          marginBottom: "20px",
        }}
      >
        ← Back
      </button>

      <h1
        style={{
          marginBottom: "30px",
          color: "#444",
        }}
      >
        📊 Weekly Analytics
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(4, 1fr)",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            background: "#DFF7E2",
            padding: "20px",
            borderRadius: "18px",
          }}
        >
          <h3>Total Focus</h3>
          <h2>{totalFocus} min</h2>
        </div>

        <div
          style={{
            background: "#DDEEFF",
            padding: "20px",
            borderRadius: "18px",
          }}
        >
          <h3>Avg Focus</h3>
          <h2>{avgFocus} min</h2>
        </div>

        <div
          style={{
            background: "#FFE4D6",
            padding: "20px",
            borderRadius: "18px",
          }}
        >
          <h3>Avg Completion</h3>
          <h2>{avgCompletion}%</h2>
        </div>

        <div
          style={{
            background: "#FFDDEE",
            padding: "20px",
            borderRadius: "18px",
          }}
        >
          <h3>🔥 Streak</h3>
          <h2>{streak} Days</h2>
        </div>
      </div>

      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "25px",
          marginBottom: "30px",
          boxShadow:
            "0 5px 15px rgba(0,0,0,0.05)",
        }}
      >
        <h2>
          ⏱ Focus Time Trend (Mon-Sun)
        </h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <LineChart data={focusData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="focusTime"
              stroke="#89CFF0"
              strokeWidth={4}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "25px",
          boxShadow:
            "0 5px 15px rgba(0,0,0,0.05)",
        }}
      >
        <h2>
          ✅ Task Completion Trend
        </h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <LineChart data={completionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis
              domain={[0, 100]}
            />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="percentage"
              strokeWidth={4}
              stroke="#90EE90"
            />
          </LineChart>
        </ResponsiveContainer>

        <div
          style={{
            marginTop: "20px",
            color: "#666",
            fontSize: "15px",
          }}
        >
          🏆 Most Productive Day:
          {" "}
          <strong>{bestFocusDay}</strong>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;