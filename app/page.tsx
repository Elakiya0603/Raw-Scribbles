"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Thought,
  getThoughts,
  addThought,
  updateThought,
  deleteThought,
} from "./utils/thoughts";
import { useUser } from "./userContext";

export default function ThoughtsPage() {
  const { user } = useUser(); // <-- use context only
  const [list, setList] = useState<Thought[]>([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsMounted(true);
    setList(getThoughts());
  }, []);

  if (!isMounted) return null;

  const isLoggedIn = !!user?.email && !!user?.username;

  const goToLogin = () => router.push("/login");

  const postThought = () => {
    if (!text.trim() || !isLoggedIn) return;

    addThought({
      id: crypto.randomUUID(),
      text: text.trim(),
      date: new Date().toLocaleString(),
      username: user!.username,
      email: user!.email,
    });

    setText("");
    setList(getThoughts());
  };

  const saveEdit = (id: string) => {
    updateThought(id, text);
    setEditingId(null);
    setText("");
    setList(getThoughts());
  };

  return (
    <div className="container">
      <h2>🖋️ Raw Scribbles</h2>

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
        <button onClick={goToLogin}>Login to write a scribble</button>
      )}

      <hr style={{ margin: "30px 0" }} />

      <h3>All Scribbles</h3>
      {list.length === 0 && <p>No scribbles yet.</p>}

      {list.map((t) => {
        const isOwner = t.email === user?.email; // <-- use context here
        return (
          <div key={t.id} className="thought">
            <strong>{t.username}</strong>
            <p>{t.text}</p>
            <small>{t.date}</small>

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
