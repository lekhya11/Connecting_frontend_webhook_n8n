import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!name || !email || !phone) {
      alert("Please fill all fields");
      return;
    }

    // simple phone validation (10 digits)
    if (!/^\d{10}$/.test(phone)) {
      alert("Enter valid 10-digit phone number");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("https://workflow.ccbp.in/webhook-test/243be135-b059-4457-9530-6d896cfe97a0", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          time: new Date().toLocaleString(),
        }),
      });

      if (response.ok) {
        alert("✅ Login successful! Notification sent");
        setName("");
        setEmail("");
        setPhone("");
      } else {
        alert("❌ Failed to send notification");
      }
    } catch (error) {
      alert("❌ Server error");
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">⚡ Login Portal</h2>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="tel"
          placeholder="Enter Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button onClick={handleLogin} disabled={loading}>
          {loading ? "Sending..." : "Login"}
        </button>
      </div>
    </div>
  );
}

export default App;