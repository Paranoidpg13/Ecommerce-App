import React, { useEffect, useState } from 'react';
import Hero from './Hero';
import { Link } from 'react-router-dom';
import axios from 'axios';
import ItemCard from './ItemCard';
import { useLocation } from 'react-router-dom';

const useQuery = () => new URLSearchParams(useLocation().search);



const SearchView = ({ onSearchComplete, onItemClick, onAddToCart, onModalClick }) => {
  const query = useQuery();
  const keyword = query.get('q') || '';
  
  const title = `You are searching for "${keyword}"`;
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Modal states
  const [selectedItem, setSelectedItem] = useState(null);
  const [quantity, setQuantity] = useState(1);
  useEffect(() => {
    if (!keyword) {
      setSearchResults([]);
      return;
    }

    const fetchEbayResults = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await axios.get(`http://localhost:5050/api/ebay-search?q=${encodeURIComponent(keyword)}`);
        console.log("API response:", res.data);
        setSearchResults(Array.isArray(res.data) ? res.data : res.data.itemSummaries || []);
      if (onSearchComplete) {
        onSearchComplete(keyword, res.data.itemSummaries || []);

      }
      
      console.log('API search results:', res.data.itemSummaries);
      } catch (err) {
        console.error('Error fetching eBay data:', err);
        setError('Failed to fetch search results.');
      } finally {
        setLoading(false);
      }
 
    };

    fetchEbayResults();
  }, [keyword]);

  if (loading) {
    return <Hero text={`Searching for "${keyword}"...`} />;
  }

  if (error) {
    return <Hero text={error} />;
  }

  if (searchResults.length === 0) {
    return <Hero text={`There are no results for "${keyword}"`} />;
  }

  const resultsHtml = searchResults.map((item, i) => (
    <ItemCard key={i} item={item} onItemClick={onItemClick} onModalClick={onModalClick} />
    
  ));
  // Handler when "Add to Cart" button clicked on item card
  const handleAddToCartClick = (item) => {
    setSelectedItem(item);
    setQuantity(1);
  };

  // Handler for confirming add to cart inside modal
  const confirmAddToCart = () => {
    onAddToCart(selectedItem, quantity);
    setSelectedItem(null);
  };
  return (
    <>
      <div className="search-results mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">{resultsHtml}</div>

    </>
  );
};

export default SearchView;
