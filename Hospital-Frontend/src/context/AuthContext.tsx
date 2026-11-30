import React, { createContext, useState, ReactNode, useContext } from 'react';

// Define the shape of your context, including setUser
interface AuthContextType {
  user: { username: string; email: string; role: string } | null;
  login: (user: { username: string; email: string; role: string }, token: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
  role: string | null;
}

// Initial context value
const initialAuthContext: AuthContextType = {
  user: null,
  login: () => {},
  logout: () => {},
  isAuthenticated: false,
  role: null,
};

// Create the context
export const AuthContext = createContext<AuthContextType>(initialAuthContext);

interface AuthContextProviderProps {
  children: ReactNode;
}

export const AuthContextProvider: React.FC<AuthContextProviderProps> = ({ children }) => {
  const [user, setUser] = useState<AuthContextType['user']>(() => {
    if (!localStorage.getItem('token')) return null;
    try {
      return JSON.parse(localStorage.getItem('user') || 'null');
    } catch {
      return null;
    }
  });
  const role = user?.role ?? null;
  const isAuthenticated = !!user;

  // Function to handle login
  const login = (user: { username: string; email: string; role: string }, token: string) => {
    setUser(user);
    localStorage.setItem('role', user.role);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token); // Store token in localStorage
  };

  // Function to handle logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('role');
    localStorage.removeItem('user');
    localStorage.removeItem('token'); // Clear token on logout
  };


  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated, role }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);

  // Check if context is undefined (which means it's used outside of the provider)
  if (!context) {
    throw new Error('useAuth must be used within an AuthContextProvider');
  }

  return context;
};
