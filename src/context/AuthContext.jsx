
import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("country-explorer-user"));
    } catch {
      return null;
    }
  });

  function login(email, password) {
    if (!email || !password) {
      return {
        success: false,
        message: "Please enter email and password.",
      };
    }

    const loggedInUser = {
      name: email.split("@")[0],
      email,
      role: "Registered User",
    };

    setUser(loggedInUser);
    localStorage.setItem(
      "country-explorer-user",
      JSON.stringify(loggedInUser)
    );

    return { success: true };
  }

  function register(name, email, password) {
    if (!name || !email || !password) {
      return {
        success: false,
        message: "Please fill in all fields.",
      };
    }

    return login(email, password);
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("country-explorer-user");
  }

  return (
    <AuthContext.Provider
      value={{ user, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
