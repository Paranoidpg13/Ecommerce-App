import React from 'react';
// import { useState } from 'react';
// const ItemCard = ({ item, onItemClick, onModalClick }) => {
//   const handleClick = () => {
//     if (onItemClick) onItemClick(item);
    
//   };

//   return (
    
//     <>
        
        
        
        
//         <div onClick={handleClick}>




        
//         <div
      
//     className="card-deets bg-white shadow-md rounded-lg overflow-hidden cursor-pointer"
      
//     >
//         <img onClick={handleClick} className="w-full h-60 object-cover" src={item.image?.imageUrl} alt={item.title} />
//         <div className="p-4">
//           <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
//           <p className="text-gray-700">
//             {item.price?.value} {item.price?.currency}
//           </p>
//         </div>
//         <div className="block text-blue-500 hover:underline text-center"
//           onClick={(e) => e.stopPropagation()}
//         >
//           <a onClick={handleClick} href={item.itemWebUrl} target="_blank" rel="noopener noreferrer">

//            View on eBay
//           </a>
         
//         </div>
//       {/* </a> */}
//     </div>
    
//         </div>

    
//     </>
    

//   );
// };



const ItemCard = ({ item, onItemClick, onModalClick }) => {
  const handleCardClick = () => {
    if (onItemClick) onItemClick(item);
  };

  const handleAddToCartClick = (e) => {
    e.stopPropagation(); // Prevent card click
    if (onModalClick) onModalClick(item); // Open modal from parent
  };

  return (
    <div
      onClick={handleCardClick}
      className="bg-white shadow-md rounded-lg overflow-hidden cursor-pointer"
    >
      <img
        className="w-full h-60 object-cover"
        src={item.image?.imageUrl}
        alt={item.title}
      />

      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
        <p className="text-gray-700">
          {item.price?.value} {item.price?.currency}
        </p>

        {/* Add to Cart Button */}
        {/* <button
          onClick={handleAddToCartClick}

          className="mt-2 w-full bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700"
        >
          Add to Cart
        </button>
         */}
         <button
          onClick={(e) => {
            e.stopPropagation();  // prevent parent click handlers
            if (onModalClick) onModalClick(item);
          }}
          className="mt-2 w-full bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700"
        >
          Add to Cart
        </button>
      </div>

      {/* View on eBay link */}
      <div
        className="block text-blue-500 hover:underline text-center pb-3"
        onClick={(e) => e.stopPropagation()}
      >
        <a
          href={item.itemWebUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View on eBay
        </a>
      </div>
    </div>
  );
};


export default ItemCard;