function StreakCard({ streak }) {
  let emoji = "😔";

  if (streak >= 1) emoji = "🙂";
  if (streak >= 4) emoji = "😄";
  if (streak >= 11) emoji = "🤩";
  if (streak >= 20) emoji = "🥳";

  return (
    <div
      style={{
        background: "#FFDDEE",
        borderRadius: "20px",
        padding: "20px",
        width: "100%",
        boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
      }}
    >
      <h3
        style={{
          color: "#666",
          marginBottom: "10px",
        }}
      >
        🔥 Streak
      </h3>

      <h2
        style={{
          margin: 0,
          color: "#444",
        }}
      >
        {streak} Days
      </h2>

      <div
        style={{
          fontSize: "35px",
          marginTop: "10px",
        }}
      >
        {emoji}
      </div>
    </div>
  );
}

export default StreakCard;