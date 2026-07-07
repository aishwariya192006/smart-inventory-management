import { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, AlertTriangle, DollarSign } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({ totalItems: 0, lowStock: 0, totalValue: 0 });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data: items } = await axios.get('http://localhost:5000/api/items');
      const { data: lowStockItems } = await axios.get('http://localhost:5000/api/items/low-stock');
      
      const totalItems = items.length;
      const lowStock = lowStockItems.length;
      const totalValue = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

      setStats({ totalItems, lowStock, totalValue });
    } catch (error) {
      console.error("Error fetching stats", error);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 style={{ fontSize: '1.8rem' }}>Dashboard Overview</h1>
      </div>
      
      <div className="dashboard-grid">
        <div className="stat-card glass">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="stat-title">Total Items</span>
            <Package size={20} color="var(--accent)" />
          </div>
          <span className="stat-value">{stats.totalItems}</span>
        </div>
        
        <div className="stat-card glass">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="stat-title">Low Stock Alerts</span>
            <AlertTriangle size={20} color="var(--danger)" />
          </div>
          <span className="stat-value">{stats.lowStock}</span>
        </div>
        
        <div className="stat-card glass">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="stat-title">Total Inventory Value</span>
            <DollarSign size={20} color="var(--success)" />
          </div>
          <span className="stat-value">${stats.totalValue.toFixed(2)}</span>
        </div>
      </div>
      
      <div className="glass" style={{ padding: '1.5rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>Recent Activity</h3>
        <p style={{ color: 'var(--text-secondary)' }}>Welcome to your Smart Inventory Dashboard. Statistics are updated in real-time.</p>
      </div>
    </div>
  );
}
