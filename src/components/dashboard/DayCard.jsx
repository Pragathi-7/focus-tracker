function DayCard() {
  const day = new Date().toLocaleDateString("en-US", {
    weekday: "long",
  });

  return (
    <div
      style={{
        background: "#FFDDEE",
        padding: "20px",
        borderRadius: "18px",
        textAlign: "center",
      }}
    >
      <h3>🌞 Day</h3>
      <p>{day}</p>
    </div>
  );
}

export default DayCard;