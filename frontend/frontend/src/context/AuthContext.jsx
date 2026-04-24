import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

// ✅ ONLY NAMED EXPORT
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
  try {
    const stored = localStorage.getItem("user");

    if (!stored || stored === "undefined") return null;

    return JSON.parse(stored);
  } catch (error) {
    console.error("Invalid JSON in localStorage", error);
    return null;
  }
});

  const login = async (email, password) => {
    const fakeUser = {
      id: 1,
      name: "Rithish",
      email,
    };

    localStorage.setItem("user", JSON.stringify(fakeUser));
    setUser(fakeUser);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ✅ ONLY NAMED EXPORT
export function useAuth() {
  return useContext(AuthContext);
}