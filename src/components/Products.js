import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Modal from './Modal';
import ItemCard from './ItemCard'; // adjust path if needed

const Products = ({ onItemClick, onModalClick }) => {
  const [categories, setCategories] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');



  // Load categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('http://localhost:5050/api/categories'); // or full URL
        const data = await res.json();
        setCategories(data.categories);
      } catch (err) {
        setError('Failed to load categories');
        console.error(err);
      }
    };


      // Load products when category changes
  console.log('Fetching products for category:', selectedCategoryId);

  
    fetchCategories();
  }, []);



    useEffect(() => {
  if (!selectedCategoryId && !searchTerm.trim()) {
    setProducts([]);
    return;
  }

  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (selectedCategoryId) params.categoryId = selectedCategoryId;
      if (searchTerm.trim()) params.q = searchTerm.trim();

      const res = await axios.get('http://localhost:5050/api/ebay-search', { params });

      const items = res.data.itemSummaries || res.data.products || res.data || [];
      setProducts(Array.isArray(items) ? items : []);
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  fetchProducts(); // ✅ Call it here
}, [selectedCategoryId, searchTerm]);


    
  return (
    
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">Browse Products by Category</h1>

      {/* Category Selector */}
      <div className="mb-6">
        <select
          value={selectedCategoryId}
          onChange={(e) => setSelectedCategoryId(e.target.value)}
          className="border border-gray-300 rounded px-4 py-2"
        >
          <option value="">-- Select a Category --</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

        {/* Error Message */}
      {error && <p className="text-red-500 mb-4">{error}</p>}

      {/* Loading */}
      {loading && <p>Loading products...</p>}

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <ItemCard
            key={item.itemId || item.id}
            item={item}
            onItemClick={onItemClick}
            onModalClick={onModalClick}
          />
        ))}
      </div>

      {!loading && selectedCategoryId && products.length === 0 && (
        <p className="text-gray-500 mt-4">No products found for this category.</p>
      )}
    </div>
  );
};



export default Products;