function Card({ title, children }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(15px)",
        borderRadius: "25px",
        padding: "25px",
        marginBottom: "25px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
      }}
    >
      <h2
        style={{
          marginTop: 0,
          color: "#444",
        }}
      >
        {title}
      </h2>

      {children}
    </div>
  );
}

export default Card;