import React, { useEffect } from 'react';
import axios from 'axios';
import { Route, Routes, Navigate, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Sidebar from './components/Sidebar/Sidebar';
import Add from './pages/Add/Add';
import List from './pages/List/List';
import Orders from './pages/Orders/Orders';
import Landing from './pages/Landing/Landing';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import { AdminProvider, useAdmin } from './context/AdminContext';
import { url } from './assets/assets';

function AdminLayout(){
  const {logout,admin}=useAdmin(); const navigate=useNavigate();
  const handleLogout=()=>{logout();navigate('/',{replace:true});};
  return <div className="admin-shell"><header className="admin-topbar"><div className="admin-brand"><span>✚</span> Pharmacy</div><div className="admin-account"><span>{admin?.name||'Admin'}</span><button onClick={handleLogout}>Logout ↗</button></div></header><div className="admin-workspace"><Sidebar/><main className="admin-main"><Routes><Route path="dashboard" element={<Dashboard/>}/><Route path="add" element={<Add url={url}/>}/><Route path="list" element={<List url={url}/>}/><Route path="orders" element={<Orders url={url}/>}/><Route path="*" element={<Navigate to="/dashboard" replace/>}/></Routes></main></div></div>;
}
function AppRoutes(){
 const { logout } = useAdmin();
 const navigate = useNavigate();
 useEffect(() => {
   const interceptor = axios.interceptors.response.use(response => response, error => {
     const status = error.response?.status;
     const requestUrl = error.config?.url || '';
     if ((status === 401 || status === 403) && !requestUrl.includes('/api/user/admin/login')) {
       logout();
       navigate('/login', { replace: true });
     }
     return Promise.reject(error);
   });
   return () => axios.interceptors.response.eject(interceptor);
 }, [logout, navigate]);
 return <><ToastContainer/><Routes><Route path="/" element={<Landing/>}/><Route path="/login" element={<Login/>}/><Route element={<ProtectedRoute/>}><Route path="/*" element={<AdminLayout/>}/></Route></Routes></>;
}
export default function App(){return <AdminProvider><AppRoutes/></AdminProvider>}
