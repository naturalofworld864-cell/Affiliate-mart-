import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productsAPI } from '../services/api';
import ProductCard from '../components/products/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { FiFilter, FiSearch, FiX } from 'react-icons/fi';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: '-price', label: 'Price: High to Low' },
  { value: 'price', label: 'Price: Low to High' },
  { value: 'rating', label: 'Top Rated' },
];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const currentCategory = searchParams.get('category') || '';
  const currentSearch = searchParams.get('search') || '';
  const currentSort = searchParams.get('sort') || 'newest';
  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  useEffect(() => {
    productsAPI.getCategories().then((res) => setCategories(res.data.categories)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = { page: currentPage, limit: 12, sort: currentSort };
    if (currentCategory) params.category = currentCategory;
    if (currentSearch) params.search = currentSearch;

    productsAPI
      .getAll(params)
      .then((res) => {
        setProducts(res.data.products);
        setPagination(res.data.pagination);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [currentCategory, currentSearch, currentSort, currentPage]);

  const updateParams = (updates) => {
    const newParams = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (v) newParams.set(k, v);
      else newParams.delete(k);
    });
    if (updates.category !== undefined || updates.search !== undefined) newParams.set('page', '1');
    setSearchParams(newParams);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          {currentCategory || 'All Products'}
          {currentSearch && <span className="text-gray-500 font-normal"> — "{currentSearch}"</span>}
        </h1>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-1 px-3 py-2 border rounded-lg text-sm"
          >
            <FiFilter /> Filters
          </button>
          <select
            value={currentSort}
            onChange={(e) => updateParams({ sort: e.target.value })}
            className="px-3 py-2 border rounded-lg text-sm bg-white"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-56 shrink-0`}>
          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                defaultValue={currentSearch}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') updateParams({ search: e.target.value });
                }}
                className="w-full pl-10 pr-4 py-2 border rounded-lg text-sm"
              />
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Categories</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => updateParams({ category: '' })}
                  className={`text-sm w-full text-left px-2 py-1 rounded ${!currentCategory ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  All Categories
                </button>
              </li>
              {categories.map((cat) => (
                <li key={cat.name}>
                  <button
                    onClick={() => updateParams({ category: cat.name })}
                    className={`text-sm w-full text-left px-2 py-1 rounded flex justify-between ${currentCategory === cat.name ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-600 hover:text-gray-900'}`}
                  >
                    {cat.name}
                    <span className="text-gray-400">{cat.count}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {(currentCategory || currentSearch) && (
            <button
              onClick={() => { setSearchParams({}); }}
              className="mt-4 flex items-center gap-1 text-sm text-red-500 hover:text-red-700"
            >
              <FiX /> Clear filters
            </button>
          )}
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? (
            <LoadingSpinner />
          ) : products.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No products found</p>
              <button onClick={() => setSearchParams({})} className="mt-4 text-indigo-600 hover:text-indigo-700">
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="flex justify-center mt-8 gap-2">
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => updateParams({ page: String(page) })}
                      className={`px-4 py-2 rounded-lg text-sm ${page === currentPage ? 'bg-indigo-600 text-white' : 'bg-white border hover:bg-gray-50'}`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
