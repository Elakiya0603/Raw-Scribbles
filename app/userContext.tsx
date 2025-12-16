"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type User = {
  username: string | null;
  email: string | null;
};

type UserContextType = {
  user: User;
  setUser: (user: User) => void;
};

const UserContext = createContext<UserContextType>({
  user: { username: null, email: null },
  setUser: () => {},
});

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User>({
    username: null,
    email: null,
  });

  useEffect(() => {
    const storedUser = {
      username: localStorage.getItem("username"),
      email: localStorage.getItem("userEmail"),
    };
    setUser(storedUser);

    const handleStorage = () => {
      setUser({
        username: localStorage.getItem("username"),
        email: localStorage.getItem("userEmail"),
      });
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>;
};

export const useUser = () => useContext(UserContext);
