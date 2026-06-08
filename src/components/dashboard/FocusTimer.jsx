import { useEffect, useState } from "react";

function FocusTimer() {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(25);

  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const [savedHours, setSavedHours] = useState(0);
  const [savedMinutes, setSavedMinutes] = useState(25);

  useEffect(() => {
    let interval;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    if (timeLeft === 0 && isRunning) {
      setIsRunning(false);

      const focusedMinutes =
        savedHours * 60 + savedMinutes;

      const previousFocusTime =
        Number(localStorage.getItem("focusTime")) || 0;

      localStorage.setItem(
        "focusTime",
        previousFocusTime + focusedMinutes
      );

      alert("🎉 Focus Session Completed!");
    }

    return () => clearInterval(interval);
  }, [
    isRunning,
    timeLeft,
    savedHours,
    savedMinutes,
  ]);

  const setTimer = () => {
    const totalSeconds =
      hours * 3600 + minutes * 60;

    setSavedHours(hours);
    setSavedMinutes(minutes);

    setTimeLeft(totalSeconds);
    setIsRunning(false);
  };

  const startTimer = () => {
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);

    const totalSeconds =
      savedHours * 3600 +
      savedMinutes * 60;

    setTimeLeft(totalSeconds);
  };

  const displayHours = String(
    Math.floor(timeLeft / 3600)
  ).padStart(2, "0");

  const displayMinutes = String(
    Math.floor((timeLeft % 3600) / 60)
  ).padStart(2, "0");

  const displaySeconds = String(
    timeLeft % 60
  ).padStart(2, "0");

  return (
    <div
      style={{
        background: "white",
        borderRadius: "25px",
        padding: "40px",
        textAlign: "center",
        boxShadow:
          "0 10px 25px rgba(0,0,0,0.05)",
      }}
    >
      <div
        style={{
          fontSize: "90px",
          marginBottom: "20px",
        }}
      >
        ⏰
      </div>

      <h1
        style={{
          fontSize: "48px",
          color: "#444",
          marginBottom: "30px",
        }}
      >
        {displayHours}:{displayMinutes}:{displaySeconds}
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginBottom: "25px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="number"
          min="0"
          value={hours}
          onChange={(e) =>
            setHours(Number(e.target.value))
          }
          placeholder="Hours"
          style={{
            width: "120px",
            padding: "12px",
            borderRadius: "12px",
            border: "1px solid #ddd",
            textAlign: "center",
            fontSize: "16px",
          }}
        />

        <input
          type="number"
          min="1"
          max="59"
          value={minutes}
          onChange={(e) =>
            setMinutes(Number(e.target.value))
          }
          placeholder="Minutes"
          style={{
            width: "120px",
            padding: "12px",
            borderRadius: "12px",
            border: "1px solid #ddd",
            textAlign: "center",
            fontSize: "16px",
          }}
        />

        <button
          onClick={setTimer}
          style={{
            background: "#D6EAF8",
            border: "none",
            padding: "12px 20px",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Set Timer
        </button>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={startTimer}
          style={{
            background: "#D4F6D2",
            border: "none",
            padding: "14px 24px",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          ▶ Start
        </button>

        <button
          onClick={pauseTimer}
          style={{
            background: "#FFF2B3",
            border: "none",
            padding: "14px 24px",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          ⏸ Pause
        </button>

        <button
          onClick={resetTimer}
          style={{
            background: "#FFD6E7",
            border: "none",
            padding: "14px 24px",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          🔄 Reset
        </button>
      </div>
    </div>
  );
}

export default FocusTimer;