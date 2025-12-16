export type Thought = {
  id: string;
  text: string;
  date: string;
  username: any;
  email: any;
};

// Get all public scribbles
export const getThoughts = (): Thought[] => {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("public_scribbles") || "[]");
};

// Save all scribbles
const saveThoughts = (thoughts: Thought[]) => {
  localStorage.setItem("public_scribbles", JSON.stringify(thoughts));
};

// Add new scribble
export const addThought = (thought: Thought) => {
  const list = getThoughts();
  list.unshift(thought);
  saveThoughts(list);
};

// Update scribble (owner only)
export const updateThought = (id: string, text: string) => {
  const list = getThoughts().map((t) =>
    t.id === id ? { ...t, text } : t
  );
  saveThoughts(list);
};

// Delete scribble (owner only)
export const deleteThought = (id: string) => {
  const list = getThoughts().filter((t) => t.id !== id);
  saveThoughts(list);
};
