import React from 'react';
import './Sidebar.css';
import {assets} from '../../assets/assets';
import {NavLink} from 'react-router-dom';
const Sidebar=()=> <aside className="sidebar"><div className="sidebar-options"><NavLink to="/dashboard" className="sidebar-option"><span>⌂</span><p>Dashboard</p></NavLink><NavLink to="/add" className="sidebar-option"><img src={assets.add_icon} alt=""/><p>Add Medicine</p></NavLink><NavLink to="/list" className="sidebar-option"><img src={assets.order_icon} alt=""/><p>Manage Medicines</p></NavLink><NavLink to="/orders" className="sidebar-option"><img src={assets.parcel_icon} alt=""/><p>Orders</p></NavLink></div></aside>;
export default Sidebar;
