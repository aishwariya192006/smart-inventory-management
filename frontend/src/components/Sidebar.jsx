import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, Tags, ShoppingCart, Shield } from 'lucide-react';

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Smart Inventory</h2>
      <nav>
        <NavLink to="/" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/billing" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <ShoppingCart size={20} />
          <span>Billing / POS</span>
        </NavLink>
        <NavLink to="/inventory" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <Package size={20} />
          <span>Inventory</span>
        </NavLink>
        <NavLink to="/categories" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <Tags size={20} />
          <span>Categories</span>
        </NavLink>
        <NavLink to="/warranty" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <Shield size={20} />
          <span>Warranty</span>
        </NavLink>
      </nav>
    </div>
  );
}
