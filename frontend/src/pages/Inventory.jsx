import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Inventory() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', sku: '', category: '', quantity: 0, price: 0, lowStockThreshold: 5 });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchItems();
    fetchCategories();
  }, []);

  const fetchItems = async () => {
    const { data } = await axios.get('http://localhost:5000/api/items');
    setItems(data);
  };

  const fetchCategories = async () => {
    const { data } = await axios.get('http://localhost:5000/api/categories');
    setCategories(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/items/${editingId}`, formData);
      } else {
        await axios.post('http://localhost:5000/api/items', formData);
      }
      setShowModal(false);
      setEditingId(null);
      fetchItems();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this item?')) {
      await axios.delete(`http://localhost:5000/api/items/${id}`);
      fetchItems();
    }
  };

  const handleEdit = (item) => {
    setFormData({
      name: item.name, sku: item.sku, category: item.category?._id || '', 
      quantity: item.quantity, price: item.price, lowStockThreshold: item.lowStockThreshold
    });
    setEditingId(item._id);
    setShowModal(true);
  };

  return (
    <div>
      <div className="page-header">
        <h1 style={{ fontSize: '1.8rem' }}>Inventory</h1>
        <button className="btn btn-primary" onClick={() => { setFormData({ name: '', sku: '', category: '', quantity: 0, price: 0, lowStockThreshold: 5 }); setEditingId(null); setShowModal(true); }}>
          <Plus size={18} /> Add Item
        </button>
      </div>

      <div className="glass table-container">
        <table>
          <thead>
            <tr>
              <th>SKU</th>
              <th>Name</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item._id}>
                <td>{item.sku}</td>
                <td>{item.name}</td>
                <td>{item.category?.name || '-'}</td>
                <td>{item.quantity}</td>
                <td>${item.price.toFixed(2)}</td>
                <td>
                  {item.quantity <= item.lowStockThreshold ? (
                    <span className="badge badge-danger">Low Stock</span>
                  ) : (
                    <span className="badge badge-success">In Stock</span>
                  )}
                </td>
                <td style={{ display: 'flex', gap: '0.5rem' }}>
                  <button style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer' }} onClick={() => handleEdit(item)}>
                    <Edit2 size={18} />
                  </button>
                  <button style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer' }} onClick={() => handleDelete(item._id)}>
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass" style={{ width: '400px', padding: '2rem', background: 'var(--bg-secondary)' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>{editingId ? 'Edit Item' : 'Add Item'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label>SKU</label>
                <input required value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Category</label>
                {categories.length === 0 ? (
                  <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    No categories found. You can add categories on the <Link to="/categories" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Categories page</Link>, or leave this blank for now.
                  </div>
                ) : (
                  <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                    <option value="">Select Category (Optional)</option>
                    {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                  </select>
                )}
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Quantity</label>
                  <input type="number" required value={formData.quantity} onChange={e => setFormData({...formData, quantity: parseInt(e.target.value)})} />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Price</label>
                  <input type="number" step="0.01" required value={formData.price} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" className="btn" style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-primary)' }} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
