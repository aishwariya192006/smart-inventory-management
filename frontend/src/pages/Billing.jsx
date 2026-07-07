import { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingCart, Plus, Trash2, CheckCircle, Receipt, X, Printer } from 'lucide-react';

export default function Billing() {
  const [items, setItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [selectedItem, setSelectedItem] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Invoice Modal State
  const [showInvoice, setShowInvoice] = useState(false);
  const [lastBill, setLastBill] = useState(null);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/items');
      setItems(data); // Show all items, we'll disable out of stock ones in the UI
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddToCart = () => {
    if (!selectedItem || quantity <= 0) return;

    const itemDetails = items.find(i => i._id === selectedItem);
    if (!itemDetails) return;

    if (quantity > itemDetails.quantity) {
      alert(`Cannot add more than available stock (${itemDetails.quantity})`);
      return;
    }

    const existingCartItem = cart.find(c => c.item._id === selectedItem);
    if (existingCartItem) {
      if (existingCartItem.quantity + quantity > itemDetails.quantity) {
        alert('Total quantity exceeds available stock!');
        return;
      }
      setCart(cart.map(c => 
        c.item._id === selectedItem ? { ...c, quantity: c.quantity + quantity } : c
      ));
    } else {
      setCart([...cart, { item: itemDetails, quantity, price: itemDetails.price }]);
    }

    setSelectedItem('');
    setQuantity(1);
  };

  const handleRemoveFromCart = (id) => {
    setCart(cart.filter(c => c.item._id !== id));
  };

  const totalAmount = cart.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    try {
      const payload = {
        customerName: customerName || 'Walk-in Customer',
        items: cart.map(c => ({ item: c.item._id, quantity: c.quantity, price: c.price })),
        totalAmount
      };

      const response = await axios.post('http://localhost:5000/api/bills', payload);
      
      // Save bill for invoice modal
      setLastBill({
        id: response.data._id,
        date: new Date(response.data.createdAt).toLocaleString(),
        customerName: response.data.customerName,
        items: [...cart],
        totalAmount: response.data.totalAmount
      });
      setShowInvoice(true);

      setIsSuccess(true);
      setCart([]);
      setCustomerName('');
      fetchItems(); // Refresh inventory
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (error) {
      alert('Error processing bill: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShoppingCart size={28} className="text-accent" /> Point of Sale
        </h1>
      </div>

      {isSuccess && (
        <div style={{ padding: '1rem', background: 'rgba(34, 197, 94, 0.1)', color: 'var(--success)', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckCircle size={20} /> Bill generated successfully!
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        
        {/* Left Side: Add Items */}
        <div className="glass" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>Add Item to Bill</h2>
          
          <div className="form-group">
            <label>Customer Name (Optional)</label>
            <input 
              type="text" 
              placeholder="e.g. John Doe"
              value={customerName}
              onChange={e => setCustomerName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Select Item</label>
            <select value={selectedItem} onChange={e => setSelectedItem(e.target.value)}>
              <option value="">-- Choose Item --</option>
              {items.map(item => (
                <option key={item._id} value={item._id} disabled={item.quantity <= 0}>
                  {item.name} - ${item.price?.toFixed(2) || '0.00'} {item.quantity <= 0 ? '(Out of Stock)' : `(Stock: ${item.quantity})`}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Quantity</label>
            <input 
              type="number" 
              min="1"
              value={quantity}
              onChange={e => setQuantity(parseInt(e.target.value) || 1)}
            />
          </div>

          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleAddToCart}>
            <Plus size={18} /> Add to Cart
          </button>
        </div>

        {/* Right Side: Cart Summary */}
        <div className="glass" style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>Current Bill</h2>
          
          <div style={{ flex: 1, overflowY: 'auto', marginBottom: '1rem' }}>
            {cart.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginTop: '2rem' }}>Cart is empty.</p>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                    <th style={{ padding: '0.5rem' }}>Item</th>
                    <th style={{ padding: '0.5rem' }}>Qty</th>
                    <th style={{ padding: '0.5rem' }}>Price</th>
                    <th style={{ padding: '0.5rem' }}>Total</th>
                    <th style={{ padding: '0.5rem' }}></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map(c => (
                    <tr key={c.item._id} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.5rem' }}>{c.item.name}</td>
                      <td style={{ padding: '0.5rem' }}>{c.quantity}</td>
                      <td style={{ padding: '0.5rem' }}>${c.price.toFixed(2)}</td>
                      <td style={{ padding: '0.5rem' }}>${(c.price * c.quantity).toFixed(2)}</td>
                      <td style={{ padding: '0.5rem', textAlign: 'right' }}>
                        <button style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer' }} onClick={() => handleRemoveFromCart(c.item._id)}>
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div style={{ borderTop: '2px solid var(--border)', paddingTop: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
              <span>Total:</span>
              <span>${totalAmount.toFixed(2)}</span>
            </div>
            <button 
              className="btn btn-primary" 
              style={{ width: '100%', justifyContent: 'center', padding: '1rem', fontSize: '1.1rem', background: cart.length === 0 ? 'var(--border)' : 'var(--success)' }} 
              disabled={cart.length === 0}
              onClick={handleCheckout}
            >
              Generate Bill & Checkout
            </button>
          </div>
        </div>
      </div>

      {/* Invoice Modal Overlay */}
      {showInvoice && lastBill && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999
        }}>
          <div className="glass" style={{ width: '500px', padding: '2.5rem', position: 'relative', background: 'var(--bg-primary)' }}>
            <button 
              onClick={() => setShowInvoice(false)}
              style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
            >
              <X size={24} />
            </button>

            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <Receipt size={48} className="text-accent" style={{ margin: '0 auto 1rem auto' }} />
              <h2 style={{ fontSize: '1.8rem', margin: 0 }}>Invoice Receipt</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>Bill ID: {lastBill.id}</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontSize: '0.95rem' }}>
              <div>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Customer:</p>
                <p style={{ fontWeight: 'bold', margin: '0.25rem 0' }}>{lastBill.customerName}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Date:</p>
                <p style={{ fontWeight: 'bold', margin: '0.25rem 0' }}>{lastBill.date}</p>
              </div>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border)', textAlign: 'left', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <th style={{ padding: '0.5rem 0' }}>Description</th>
                  <th style={{ padding: '0.5rem 0', textAlign: 'center' }}>Qty</th>
                  <th style={{ padding: '0.5rem 0', textAlign: 'right' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {lastBill.items.map(c => (
                  <tr key={c.item._id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.75rem 0' }}>{c.item.name} <br/><span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>@ ${c.price.toFixed(2)}</span></td>
                    <td style={{ padding: '0.75rem 0', textAlign: 'center' }}>{c.quantity}</td>
                    <td style={{ padding: '0.75rem 0', textAlign: 'right' }}>${(c.price * c.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: 'bold', padding: '1rem 0', borderTop: '2px dashed var(--border)' }}>
              <span>Grand Total</span>
              <span className="text-accent">${lastBill.totalAmount.toFixed(2)}</span>
            </div>

            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1.5rem', background: 'var(--accent)' }} onClick={() => window.print()}>
              <Printer size={18} /> Print Receipt
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
