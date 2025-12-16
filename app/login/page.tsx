"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "../userContext"; // <-- import context

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const { setUser } = useUser(); // <-- get setUser to update context
  const router = useRouter();

  const handleLogin = () => {
    if (!email.trim() || !username.trim()) {
      alert("Please enter username and email");
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address");
    return;
  }
    // Save to localStorage
    localStorage.setItem("userEmail", email);
    localStorage.setItem("username", username);

    // Update context so header & other components update immediately
    setUser({ email, username });

    // Redirect to home (ThoughtsPage)
    router.replace("/");
  };

  return (
    <div className="container">
      <h1>🖋️ Login</h1>
      <p>Login to write your own scribble</p>

      <label>Username</label>
      <input
        type="text"
        placeholder="Your name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br />

      <label>Email</label>
      <input
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
