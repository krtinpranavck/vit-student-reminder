import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);
  const [profilePic, setProfilePic] = useState(localStorage.getItem("profilePic") || null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, [token]);

  const updateProfilePic = (dataUrl) => {
    setProfilePic(dataUrl);
    if (dataUrl) {
      localStorage.setItem("profilePic", dataUrl);
    } else {
      localStorage.removeItem("profilePic");
    }
  };

  const login = async (email, password) => {
    // Mock login logic
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          const mockUser = { id: 1, email, name: email.split('@')[0], isHosteller: true };
          const mockToken = "mock-jwt-token-123";
          setToken(mockToken);
          setUser(mockUser);
          localStorage.setItem("token", mockToken);
          localStorage.setItem("user", JSON.stringify(mockUser));
          resolve();
        } else {
          reject(new Error("Invalid credentials"));
        }
      }, 500);
    });
  };

  const register = async (email, password, name, isHosteller) => {
    // Mock register logic
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password && name) {
          const mockUser = { id: 2, email, name, isHosteller };
          const mockToken = "mock-jwt-token-456";
          setToken(mockToken);
          setUser(mockUser);
          localStorage.setItem("token", mockToken);
          localStorage.setItem("user", JSON.stringify(mockUser));
          resolve();
        } else {
          reject(new Error("Missing fields"));
        }
      }, 500);
    });
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setProfilePic(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("profilePic");
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, loading, profilePic, updateProfilePic }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
