import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Warranty() {
  const [warranties, setWarranties] = useState([]);
  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ item: '', customerName: '', serialNumber: '', purchaseDate: '', expirationDate: '', status: 'Active' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchWarranties();
    fetchItems();
  }, []);

  const fetchWarranties = async () => {
    const { data } = await axios.get('http://localhost:5000/api/warranties');
    setWarranties(data);
  };

  const fetchItems = async () => {
    const { data } = await axios.get('http://localhost:5000/api/items');
    setItems(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/warranties/${editingId}`, formData);
      } else {
        await axios.post('http://localhost:5000/api/warranties', formData);
      }
      setShowModal(false);
      setEditingId(null);
      fetchWarranties();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this warranty?')) {
      await axios.delete(`http://localhost:5000/api/warranties/${id}`);
      fetchWarranties();
    }
  };

  const handleEdit = (w) => {
    setFormData({
      item: w.item?._id || '',
      customerName: w.customerName,
      serialNumber: w.serialNumber,
      purchaseDate: new Date(w.purchaseDate).toISOString().split('T')[0],
      expirationDate: new Date(w.expirationDate).toISOString().split('T')[0],
      status: w.status
    });
    setEditingId(w._id);
    setShowModal(true);
  };

  return (
    <div>
      <div className="page-header">
        <h1 style={{ fontSize: '1.8rem' }}>Warranties</h1>
        <button className="btn btn-primary" onClick={() => { setFormData({ item: '', customerName: '', serialNumber: '', purchaseDate: '', expirationDate: '', status: 'Active' }); setEditingId(null); setShowModal(true); }}>
          <Plus size={18} /> Add Warranty
        </button>
      </div>

      <div className="glass table-container">
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Customer Name</th>
              <th>Serial Number</th>
              <th>Purchase Date</th>
              <th>Expiration Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {warranties.map(w => (
              <tr key={w._id}>
                <td>{w.item?.name || '-'}</td>
                <td>{w.customerName}</td>
                <td>{w.serialNumber}</td>
                <td>{new Date(w.purchaseDate).toLocaleDateString()}</td>
                <td>{new Date(w.expirationDate).toLocaleDateString()}</td>
                <td>
                  <span className={`badge ${w.status === 'Active' ? 'badge-success' : w.status === 'Expired' ? 'badge-danger' : 'badge-warning'}`}>
                    {w.status}
                  </span>
                </td>
                <td style={{ display: 'flex', gap: '0.5rem' }}>
                  <button style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer' }} onClick={() => handleEdit(w)}>
                    <Edit2 size={18} />
                  </button>
                  <button style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer' }} onClick={() => handleDelete(w._id)}>
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {warranties.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>No warranties found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass" style={{ width: '500px', padding: '2rem', background: 'var(--bg-secondary)' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>{editingId ? 'Edit Warranty' : 'Add Warranty'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Item</label>
                {items.length === 0 ? (
                  <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    No items found. You can add items on the <Link to="/inventory" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Inventory page</Link>.
                  </div>
                ) : (
                  <select required value={formData.item} onChange={e => setFormData({...formData, item: e.target.value})}>
                    <option value="">Select Item</option>
                    {items.map(item => <option key={item._id} value={item._id}>{item.name}</option>)}
                  </select>
                )}
              </div>
              <div className="form-group">
                <label>Customer Name</label>
                <input required value={formData.customerName} onChange={e => setFormData({...formData, customerName: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Serial Number</label>
                <input required value={formData.serialNumber} onChange={e => setFormData({...formData, serialNumber: e.target.value})} />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Purchase Date</label>
                  <input type="date" required value={formData.purchaseDate} onChange={e => setFormData({...formData, purchaseDate: e.target.value})} />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label>Expiration Date</label>
                  <input type="date" required value={formData.expirationDate} onChange={e => setFormData({...formData, expirationDate: e.target.value})} />
                </div>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select required value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                  <option value="Active">Active</option>
                  <option value="Expired">Expired</option>
                  <option value="Claimed">Claimed</option>
                </select>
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
