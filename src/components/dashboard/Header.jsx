function Header() {
  const username = localStorage.getItem("username");

  const hour = new Date().getHours();

  let greeting = "Good Evening 🌙";

  if (hour < 12) {
    greeting = "Good Morning ☀️";
  } else if (hour < 18) {
    greeting = "Good Afternoon 🌤️";
  }

  return (
    <div
      style={{
        background:
          "linear-gradient(135deg, #D9C8FF 0%, #CFEFFF 100%)",
        borderRadius: "25px",
        padding: "30px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
      }}
    >
      <h1
        style={{
          margin: 0,
          color: "#444",
        }}
      >
        {greeting}, {username} 😊
      </h1>

      <p
        style={{
          marginTop: "10px",
          color: "#666",
          fontSize: "18px",
        }}
      >
        Have a great day and stay focused 🌱
      </p>
    </div>
  );
}

export default Header;