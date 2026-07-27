import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Admin = () => {
  const [messages, setMessages] = useState([]);
  const navigate = useNavigate();

  // ========================
  // FETCH MESSAGES
  // ========================
  useEffect(() => {
    const token = localStorage.getItem("token");

    // ❗ nëse s’ka token → redirect
    if (!token) {
      navigate("/login");
      return;
    }

    fetch("http://localhost:5000/messages", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("API DATA:", data);

        // siguri që është array
        if (Array.isArray(data)) {
          setMessages(data);
        } else {
          setMessages([]);
        }
      })
      .catch((err) => {
        console.log("FETCH ERROR:", err);
        setMessages([]);
      });
  }, [navigate]);

  // ========================
  // LOGOUT
  // ========================
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{ padding: "50px" }}>
      <h1>Admin Panel 📊</h1>

      <button
        onClick={handleLogout}
        style={{
          marginBottom: "20px",
          padding: "10px 15px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>

      {/* ======================== */}
      {/* MESSAGES */}
      {/* ======================== */}
      {messages.length === 0 ? (
        <p style={{ color: "gray" }}>No messages yet...</p>
      ) : (
        messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "10px",
              backgroundColor: "#f9f9f9",
            }}
          >
            <h3>{msg.name}</h3>
            <p>
              <b>Email:</b> {msg.email}
            </p>
            <p>{msg.message}</p>
            <small style={{ color: "gray" }}>{msg.created_at}</small>
          </div>
        ))
      )}
    </div>
  );
};

export default Admin;
