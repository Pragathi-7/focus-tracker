import {
  signInWithPopup,
} from "firebase/auth";

import {
  auth,
  provider,
} from "../firebase";

function LoginPage() {
  const handleLogin = async () => {
    try {
      const result =
        await signInWithPopup(
          auth,
          provider
        );

      localStorage.setItem(
        "username",
        result.user.displayName
      );

      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F8F6FF",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "25px",
          textAlign: "center",
          width: "400px",
        }}
      >
        <h1>🎯 Focus Tracker</h1>

        <p>
          Sign in to save your progress
          across devices
        </p>

        <button
          onClick={handleLogin}
          style={{
            background: "#A7D8FF",
            border: "none",
            padding: "15px 25px",
            borderRadius: "12px",
            cursor: "pointer",
            fontSize: "16px",
            marginTop: "15px",
          }}
        >
          Continue with Google
        </button>
      </div>
    </div>
  );
}

export default LoginPage;