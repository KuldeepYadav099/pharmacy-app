import { createContext, useContext, useMemo, useState } from 'react';

const AdminContext = createContext(null);
export const AdminProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('adminToken') || '');
  const [admin, setAdmin] = useState(() => {
    try { return JSON.parse(localStorage.getItem('adminInfo') || 'null'); } catch { return null; }
  });
  const login = (newToken, info) => {
    localStorage.setItem('adminToken', newToken);
    localStorage.setItem('adminInfo', JSON.stringify(info));
    setToken(newToken); setAdmin(info);
  };
  const logout = () => {
    localStorage.removeItem('adminToken'); localStorage.removeItem('adminInfo');
    setToken(''); setAdmin(null);
  };
  const value = useMemo(() => ({ token, admin, login, logout }), [token, admin]);
  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
};
export const useAdmin = () => useContext(AdminContext);
