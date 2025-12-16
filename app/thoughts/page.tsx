"use client";

import { useEffect, useState } from "react";
import {
  getThoughts,
  addThought,
  updateThought,
  deleteThought,
  Thought,
} from "../utils/thoughts";

export default function ThoughtsPage() {
  const [list, setList] = useState<Thought[]>([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const email =
    typeof window !== "undefined"
      ? localStorage.getItem("userEmail")
      : null;

  const username =
    typeof window !== "undefined"
      ? localStorage.getItem("username")
      : null;

  const isLoggedIn = !!email && !!username;

  useEffect(() => {
    setList(getThoughts());
  }, []);

  // Post new scribble
  const postThought = () => {
    if (!text.trim() || !email || !username) return;

    addThought({
      id: crypto.randomUUID(),
      text: text.trim(),
      date: new Date().toLocaleString(),
      username,
      email,
    });

    setText("");
    setList(getThoughts());
  };

  // Save edited scribble
  const saveEdit = (id: string) => {
    updateThought(id, text);
    setEditingId(null);
    setText("");
    setList(getThoughts());
  };

  return (
    <div className="container">
      <h2>🖋️ Raw Scribbles</h2>

      {/* WRITE AREA */}
      {isLoggedIn ? (
        <>
          <textarea
            placeholder="Write your scribble…"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <br /><br />
          <button onClick={editingId ? () => saveEdit(editingId) : postThought}>
            {editingId ? "Save" : "Post"}
          </button>
        </>
      ) : (
        <p style={{ opacity: 0.7 }}>
          Login to write your own scribble ✨
        </p>
      )}

      <hr style={{ margin: "30px 0" }} />

      <h3>All Scribbles</h3>

      {list.map((t) => {
        const isOwner = t.email === email;

        return (
          <div key={t.id} className="thought">
            <strong>{t.username}</strong>
            <p>{t.text}</p>
            <small>{t.date}</small>

            {/* OWNER CONTROLS */}
            {isOwner && (
              <div style={{ marginTop: 10 }}>
                <button
                  className="secondary"
                  onClick={() => {
                    setEditingId(t.id);
                    setText(t.text);
                  }}
                >
                  Edit
                </button>{" "}
                <button
                  className="secondary"
                  onClick={() => {
                    deleteThought(t.id);
                    setList(getThoughts());
                  }}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
