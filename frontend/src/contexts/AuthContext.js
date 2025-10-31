import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Mock user data
  const mockUsers = [
    { email: 'demo@placewise.com', password: 'demo123', name: 'Demo User' },
    { email: 'test@placewise.com', password: 'test123', name: 'Test User' }
  ];

  useEffect(() => {
    // Check for existing auth state in localStorage
    const savedUser = localStorage.getItem('placewise_user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Error parsing saved user data:', error);
        localStorage.removeItem('placewise_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundUser = mockUsers.find(
      user => user.email === email && user.password === password
    );

    if (foundUser) {
      const userData = {
        id: Date.now().toString(),
        email: foundUser.email,
        name: foundUser.name,
        createdAt: new Date().toISOString()
      };
      
      setUser(userData);
      setIsAuthenticated(true);
      localStorage.setItem('placewise_user', JSON.stringify(userData));
      
      return { success: true, user: userData };
    } else {
      throw new Error('Invalid email or password');
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('placewise_user');
  };

  const register = async (email, password, name) => {
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if user already exists
    const existingUser = mockUsers.find(user => user.email === email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    // In a real app, this would be saved to a database
    const newUser = {
      id: Date.now().toString(),
      email,
      name,
      createdAt: new Date().toISOString()
    };

    setUser(newUser);
    setIsAuthenticated(true);
    localStorage.setItem('placewise_user', JSON.stringify(newUser));
    
    return { success: true, user: newUser };
  };

  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('placewise_user', JSON.stringify(updatedUser));
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
    register,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
