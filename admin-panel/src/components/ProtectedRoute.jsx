import { Navigate, Outlet } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';
export default function ProtectedRoute(){
  const {token,admin}=useAdmin();
  return token && admin ? <Outlet/> : <Navigate to="/login" replace/>;
}
