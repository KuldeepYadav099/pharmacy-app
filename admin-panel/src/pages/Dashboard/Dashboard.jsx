import { useEffect, useState } from 'react';
import axios from 'axios';
import { url } from '../../assets/assets';
import { useAdmin } from '../../context/AdminContext';
import './Dashboard.css';
export default function Dashboard(){
 const {token,admin}=useAdmin(); const [counts,setCounts]=useState({medicines:'—',orders:'—',pending:'—'});
 useEffect(()=>{const headers={token};Promise.all([axios.get(`${url}/api/med/list`),axios.get(`${url}/api/order/list`,{headers})]).then(([m,o])=>{const meds=m.data?.data||[];const orders=o.data?.data||[];setCounts({medicines:meds.length,orders:orders.length,pending:orders.filter(x=>!['Delivered','Completed'].includes(x.status)).length})}).catch(()=>{});},[token]);
 return <section className="dashboard-page"><h1>Welcome Back, {admin?.name||'Admin'}! 👋</h1><p className="dashboard-intro">Here's what's happening with your pharmacy today.</p><div className="dashboard-stats"><article><span>💊</span><div><small>Total Medicines</small><strong>{counts.medicines}</strong></div></article><article><span>🛒</span><div><small>Total Orders</small><strong>{counts.orders}</strong></div></article><article><span>⏳</span><div><small>Pending Orders</small><strong>{counts.pending}</strong></div></article></div><div className="dashboard-welcome"><div><h2>Your pharmacy at a glance</h2><p>Use the navigation menu to add medicines, maintain your catalogue and process customer orders.</p></div><div className="dashboard-cross">✚</div></div></section>;
}
