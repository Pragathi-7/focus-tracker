function DateCard({ type }) {
  const date = new Date();

  const formattedDate = date.toLocaleDateString();

  const day = date.toLocaleDateString("en-US", {
    weekday: "long",
  });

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
          color: "#888",
          marginBottom: "10px",
        }}
      >
        {type === "day" ? "Day 🌞" : "Date 📅"}
      </h3>

      <h2
        style={{
          margin: 0,
          color: "#444",
        }}
      >
        {type === "day" ? day : formattedDate}
      </h2>
    </div>
  );
}

export default DateCard;