import React from 'react';
import Hero from './Hero';
import ItemCard from './ItemCard';


const RecentSearchResults = ({ results }) => {
  if (!results || results.length === 0) {
    return <p>No recent search results available.</p>;
  }

  return (
    <ul>
      {results.map((result, index) => (
        <li key={index}>
          <a href={result.itemWebUrl} target="_blank" rel="noopener noreferrer">
            {result.title} - {result.price?.value} {result.price?.currency}
          </a>
        </li>
      ))}
    </ul>
  );
};

const Dashboard = ({ recentSearches = [], clickedItems = [], onModalClick }) => {



  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

      <section>
        <h2 className="text-xl font-semibold mb-3">Clicked Items</h2>
        {clickedItems.length === 0 ? (
          <p>No items have been clicked yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {clickedItems.map((item, idx) => (
              <ItemCard key={item.itemId || idx} item={item} 
              onModalClick={onModalClick}
              />
            ))}
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold mb-3">Recent Searches</h2>
        {recentSearches.length === 0 ? (
          <p>No recent searches.</p>
        ) : (
          recentSearches.map((search, i) => (
            <div key={i} className="mb-6">
              <h3 className="font-semibold mb-2">"{search.keyword}"</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {search.results.map((item, idx) => (
                  <ItemCard key={item.itemId || idx} item={item}
                  onModalClick={onModalClick}
                  />

                ))}
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
};
 
export default Dashboard;