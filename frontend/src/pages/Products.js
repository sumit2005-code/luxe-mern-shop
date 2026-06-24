import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../api';
import ProductCard from '../components/ProductCard';
import { FiFilter, FiX, FiChevronDown } from 'react-icons/fi';
import './Products.css';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Shoes', 'Accessories', 'Home', 'Beauty', 'Sports', 'Books'];
const SORT_OPTIONS = [
  { value: 'default', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const category = searchParams.get('category') || 'All';
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || 'default';
  const page = parseInt(searchParams.get('page') || '1');
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value); else next.delete(key);
    if (key !== 'page') next.delete('page');
    setSearchParams(next);
  };

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const params = { page, limit: 12, sort };
        if (category !== 'All') params.category = category;
        if (search) params.search = search;
        if (minPrice) params.minPrice = minPrice;
        if (maxPrice) params.maxPrice = maxPrice;

        const { data } = await API.get('/products', { params });
        setProducts(data.products || []);
        setTotal(data.total || 0);
        setPages(data.pages || 1);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [category, search, sort, page, minPrice, maxPrice]);

  return (
    <main className="products-page page-enter">
      {/* Header */}
      <div className="products-page__header">
        <div className="container">
          <h1>{search ? `Results for "${search}"` : category === 'All' ? 'All Products' : category}</h1>
          {total > 0 && <p className="text-muted">{total} product{total !== 1 ? 's' : ''}</p>}
        </div>
      </div>

      <div className="container products-page__body">
        {/* Sidebar Filters */}
        <aside className={`products-page__sidebar ${filtersOpen ? 'open' : ''}`}>
          <div className="filter-panel">
            <div className="filter-panel__header">
              <h3>Filters</h3>
              <button className="btn btn-ghost btn-icon filter-close" onClick={() => setFiltersOpen(false)}>
                <FiX size={18} />
              </button>
            </div>

            {/* Categories */}
            <div className="filter-group">
              <h4>Category</h4>
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`filter-option ${category === cat ? 'active' : ''}`}
                  onClick={() => updateParam('category', cat === 'All' ? '' : cat)}
                >
                  {cat}
                  {category === cat && <span>✓</span>}
                </button>
              ))}
            </div>

            {/* Price */}
            <div className="filter-group">
              <h4>Price Range</h4>
              <div className="price-inputs">
                <input
                  type="number" placeholder="Min ₹"
                  className="form-control" value={minPrice}
                  onChange={e => updateParam('minPrice', e.target.value)}
                />
                <span>–</span>
                <input
                  type="number" placeholder="Max ₹"
                  className="form-control" value={maxPrice}
                  onChange={e => updateParam('maxPrice', e.target.value)}
                />
              </div>
            </div>

            <button className="btn btn-outline" style={{ width: '100%' }}
              onClick={() => setSearchParams({})}>Clear All</button>
          </div>
        </aside>

        {/* Main */}
        <div className="products-page__main">
          {/* Sort bar */}
          <div className="products-sort-bar">
            <button className="btn btn-outline btn-sm filter-toggle" onClick={() => setFiltersOpen(true)}>
              <FiFilter size={14} /> Filters
            </button>
            <div className="sort-select-wrap">
              <select
                className="sort-select"
                value={sort}
                onChange={e => updateParam('sort', e.target.value)}
              >
                {SORT_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <FiChevronDown size={14} />
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid-4">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="product-skeleton-card">
                  <div className="skeleton" style={{ aspectRatio: '4/5' }} />
                  <div style={{ padding: 16 }}>
                    <div className="skeleton" style={{ height: 14, marginBottom: 8, width: '60%' }} />
                    <div className="skeleton" style={{ height: 18, marginBottom: 12 }} />
                    <div className="skeleton" style={{ height: 14, width: '40%' }} />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="products-empty">
              <div className="products-empty__icon">🔍</div>
              <h3>No products found</h3>
              <p>Try adjusting your filters or search query.</p>
              <button className="btn btn-accent mt-4" onClick={() => setSearchParams({})}>Clear Filters</button>
            </div>
          ) : (
            <div className="grid-4">
              {products.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}

          {/* Pagination */}
          {pages > 1 && (
            <div className="pagination">
              {[...Array(pages)].map((_, i) => (
                <button
                  key={i}
                  className={`pagination__btn ${page === i + 1 ? 'active' : ''}`}
                  onClick={() => updateParam('page', String(i + 1))}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile overlay */}
      {filtersOpen && <div className="filter-overlay" onClick={() => setFiltersOpen(false)} />}
    </main>
  );
};

export default Products;
