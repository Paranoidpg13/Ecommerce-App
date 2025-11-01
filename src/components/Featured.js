import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ItemCard from './ItemCard'; // Your existing product card component

const Featured = ( {onItemClick, onAddToCart, onModalClick} ) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');



  useEffect(() => {
    const fetchFeatured = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axios.get('http://localhost:5050/api/ebay/featured');
        setProducts(res.data.items || []);
      } catch (err) {
        setError('Failed to load featured products');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  if (loading) return <p>Loading featured products...</p>;
  if (error) return <p className="text-red-500">{error}</p>;



  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">Featured Best Selling Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <ItemCard 
          key={item.itemId} 
          item={item}
          onItemClick={onItemClick}
          onModalClick={onModalClick}
        />
        ))}
      </div>
    </div>
  );
};

export default Featured;