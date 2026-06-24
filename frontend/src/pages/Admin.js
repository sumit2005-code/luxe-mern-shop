import React, { useEffect, useState } from 'react';
import API from '../api';
import { toast } from 'react-toastify';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiPackage, FiUsers, FiShoppingBag, FiDollarSign } from 'react-icons/fi';
import './Admin.css';

const CATEGORIES = ['Electronics', 'Clothing', 'Shoes', 'Accessories', 'Home', 'Beauty', 'Sports', 'Books'];
const EMPTY_PRODUCT = { name: '', description: '', price: '', originalPrice: '', category: 'Electronics', brand: '', stock: '', images: [''], featured: false };

const Admin = () => {
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(EMPTY_PRODUCT);

  const loadData = async () => {
    setLoading(true);
    try {
      const [p, o, u] = await Promise.all([
        API.get('/products', { params: { limit: 100 } }),
        API.get('/orders'),
        API.get('/users')
      ]);
      setProducts(p.data.products || []);
      setOrders(o.data.orders || []);
      setUsers(u.data.users || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const openCreate = () => { setEditingProduct(null); setForm(EMPTY_PRODUCT); setModalOpen(true); };
  const openEdit = (p) => {
    setEditingProduct(p);
    setForm({ ...p, images: p.images?.length ? p.images : [''] });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        originalPrice: Number(form.originalPrice) || 0,
        stock: Number(form.stock),
        images: form.images.filter(Boolean)
      };
      if (editingProduct) {
        await API.put(`/products/${editingProduct._id}`, payload);
        toast.success('Product updated');
      } else {
        await API.post('/products', payload);
        toast.success('Product created');
      }
      setModalOpen(false);
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save product');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await API.delete(`/products/${id}`);
      toast.success('Product deleted');
      loadData();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      await API.put(`/orders/${id}/status`, { status });
      toast.success('Order updated');
      loadData();
    } catch (err) {
      toast.error('Failed to update order');
    }
  };

  const stats = [
    { label: 'Total Products', value: products.length, icon: <FiPackage /> },
    { label: 'Total Orders', value: orders.length, icon: <FiShoppingBag /> },
    { label: 'Total Users', value: users.length, icon: <FiUsers /> },
    { label: 'Revenue', value: `₹${orders.reduce((s, o) => s + o.totalPrice, 0).toLocaleString()}`, icon: <FiDollarSign /> },
  ];

  return (
    <main className="admin-page page-enter">
      <div className="container">
        <h1>Admin Dashboard</h1>

        {/* Stats */}
        <div className="admin-stats">
          {stats.map(s => (
            <div key={s.label} className="admin-stat-card">
              <div className="admin-stat-icon">{s.icon}</div>
              <div>
                <p className="admin-stat-value">{s.value}</p>
                <p className="admin-stat-label">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="admin-tabs">
          {['products', 'orders', 'users'].map(t => (
            <button key={t} className={`admin-tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {loading ? <div className="spinner" style={{ margin: '60px auto' }} /> : (
          <>
            {/* Products tab */}
            {tab === 'products' && (
              <div className="admin-panel">
                <div className="admin-panel__header">
                  <h3>Products ({products.length})</h3>
                  <button className="btn btn-accent btn-sm" onClick={openCreate}><FiPlus size={14} /> Add Product</button>
                </div>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr>
                    </thead>
                    <tbody>
                      {products.map(p => (
                        <tr key={p._id}>
                          <td className="admin-table__product">
                            <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80'} alt="" />
                            {p.name}
                          </td>
                          <td>{p.category}</td>
                          <td>₹{p.price.toLocaleString()}</td>
                          <td>{p.stock}</td>
                          <td className="admin-table__actions">
                            <button onClick={() => openEdit(p)}><FiEdit2 size={14} /></button>
                            <button onClick={() => handleDelete(p._id)} className="danger"><FiTrash2 size={14} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Orders tab */}
            {tab === 'orders' && (
              <div className="admin-panel">
                <div className="admin-panel__header"><h3>Orders ({orders.length})</h3></div>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead>
                    <tbody>
                      {orders.map(o => (
                        <tr key={o._id}>
                          <td>#{o._id.slice(-8).toUpperCase()}</td>
                          <td>{o.user?.name || 'N/A'}</td>
                          <td>₹{o.totalPrice.toLocaleString()}</td>
                          <td>
                            <select value={o.status} className="admin-status-select"
                              onChange={e => updateOrderStatus(o._id, e.target.value)}>
                              {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(s => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Users tab */}
            {tab === 'users' && (
              <div className="admin-panel">
                <div className="admin-panel__header"><h3>Users ({users.length})</h3></div>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
                    <tbody>
                      {users.map(u => (
                        <tr key={u._id}>
                          <td>{u.name}</td>
                          <td>{u.email}</td>
                          <td><span className="badge badge-accent">{u.role}</span></td>
                          <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Product modal */}
      {modalOpen && (
        <div className="admin-modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-modal__header">
              <h3>{editingProduct ? 'Edit Product' : 'New Product'}</h3>
              <button onClick={() => setModalOpen(false)}><FiX size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="admin-modal__body">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input className="form-control" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-control" rows={3} required value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Price (₹)</label>
                  <input type="number" className="form-control" required value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} />
                </div>
                <div className="form-group">
                  <label className="form-label">Original Price (₹)</label>
                  <input type="number" className="form-control" value={form.originalPrice} onChange={e => setForm(f => ({ ...f, originalPrice: e.target.value }))} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-control" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Stock</label>
                  <input type="number" className="form-control" required value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Brand</label>
                <input className="form-control" value={form.brand} onChange={e => setForm(f => ({ ...f, brand: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Image URL</label>
                <input className="form-control" placeholder="https://..." value={form.images[0]}
                  onChange={e => setForm(f => ({ ...f, images: [e.target.value] }))} />
              </div>
              <label className="admin-checkbox">
                <input type="checkbox" checked={form.featured} onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))} />
                <span>Featured product</span>
              </label>
              <button type="submit" className="btn btn-accent btn-lg" style={{ width: '100%', marginTop: 8 }}>
                {editingProduct ? 'Update Product' : 'Create Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default Admin;
