import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAdmin } from '../../context/AdminContext';
import { url } from '../../assets/assets';
import './Login.css';

export default function Login() {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const [showPassword,setShowPassword]=useState(false); const [loading,setLoading]=useState(false);
  const {login}=useAdmin(); const navigate=useNavigate();
  const submit=async(e)=>{e.preventDefault();setLoading(true);try{
    const {data}=await axios.post(`${url}/api/user/admin/login`,{email:email.trim(),password});
    if(!data.success) throw new Error(data.message||'Login failed');
    login(data.token,data.admin);toast.success('Welcome to your admin panel');navigate('/dashboard',{replace:true});
  }catch(err){toast.error(err.response?.data?.message||err.message||'Unable to log in');}finally{setLoading(false)}};
  return <main className="admin-login-page"><section className="login-visual"><Link to="/" className="login-brand"><span>✚</span> Pharmacy</Link><div className="visual-message"><div className="pulse-line">♡ ━━━ ♥ ━━━ ♡</div><h2>Online Pharmacy</h2><p>Healthier Tomorrow, Together</p><div className="visual-pills">●　◒　●　◒　●</div></div><small>Secure administration portal</small></section><section className="login-form-side"><form className="admin-login-form" onSubmit={submit}><Link to="/" className="form-brand"><span>✚</span> Pharmacy</Link><h1>Admin Login</h1><p className="login-subtitle">Welcome back! Please login to continue</p><label>Email Address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Enter your admin email" autoComplete="username" required/></label><label>Password<div className="password-wrap"><input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" required/><button type="button" onClick={()=>setShowPassword(v=>!v)} aria-label="Toggle password visibility">{showPassword?'Hide':'Show'}</button></div></label><button className="login-submit" disabled={loading}>{loading?'Signing in...':'Login'}</button><div className="login-divider"><span>OR</span></div><Link className="back-home" to="/">⌂ &nbsp; Back to Home</Link><p className="login-security">🔒 Authorized administrators only</p></form></section></main>;
}
