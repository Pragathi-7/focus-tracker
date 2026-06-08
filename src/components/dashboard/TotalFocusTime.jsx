import { useEffect, useState } from "react";
import Card from "../common/Card";

function TotalFocusTime() {
  const [focusTime, setFocusTime] = useState(0);

  useEffect(() => {
    const loadFocusTime = () => {
      const saved =
        Number(localStorage.getItem("focusTime")) || 0;

      setFocusTime(saved);
    };

    loadFocusTime();

    const interval = setInterval(() => {
      loadFocusTime();
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const hours = Math.floor(focusTime / 60);
  const minutes = focusTime % 60;

  return (
    <Card title="🎯 Today's Focus Time">
      <div
        style={{
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h1>
          {hours}h {minutes}m
        </h1>

        <p>
          Total focused time today
        </p>
      </div>
    </Card>
  );
}

export default TotalFocusTime;