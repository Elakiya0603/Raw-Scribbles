"use client";

import ThemeToggle from "./themeToggle";
import { useRouter } from "next/navigation";
import { useUser } from "./userContext"; // <-- import the context

export default function Header() {
  const { user, setUser } = useUser(); // <-- get user state from context
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("username");
    localStorage.removeItem("userEmail");
    setUser({ username: null, email: null }); // <-- update context
    router.replace("/"); // redirect to public page
  };

  return (
    <header style={headerStyle}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <img src="/logo.png" alt="Raw Scribbles" style={{ height: 40 }} />
        <span style={{ fontWeight: "bold", fontSize: 20 }}>Raw Scribbles</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <ThemeToggle />
        {user.username ? (
          <>
            <span style={{ color: "#888" }}>Hi, {user.username}</span>
            <button onClick={handleLogout} className="secondary">
              Logout
            </button>
          </>
        ) : (
          <button onClick={() => router.push("/login")}>Login</button>
        )}
      </div>
    </header>
  );
}

const headerStyle: React.CSSProperties = {
  position: "sticky",
  top: 0,
  padding: "15px 30px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  zIndex: 1000,
};
