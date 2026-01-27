import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from '../axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  // ✅ ALWAYS END LOADING
  useEffect(() => {
    if (token) {
      // nếu có API /me thì gọi ở đây
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, [token]);

  const login = async (username, password) => {
    try {
      const res = await axios.post('/api/auth/login', { username, password });

      const { token, username: name, role } = res.data;

      localStorage.setItem('token', token);
      setToken(token);
      setUser({ username: name, role });

      return { success: true };
    } catch (e) {
      console.error(e);
      return { success: false, error: 'Sai tài khoản hoặc mật khẩu' };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      login,
      logout,
      isAuthenticated: !!token,
      isAdmin: user?.role === 'ADMIN',
      loading
    }}>
      {children}
    </AuthContext.Provider>
  );
};
