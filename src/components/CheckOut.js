import React from 'react';

const CheckOut = ({ cart, onUpdateQty, onClearCart }) => {
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price.value * item.quantity,
    0
  );

  return (
    <div>
      <h2 className="text-lg text-blue-600 flex justify-center mb-4">Checkout</h2>

      {cart.length === 0 ? (
        <p className="text-center">Your cart is empty.</p>
      ) : (
        <>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {cart.map((item, idx) => (
              <li key={idx}>
                <div className="max-w-sm rounded overflow-hidden shadow-lg">
                  <img className="w-full" src={item.image?.imageUrl} alt={item.title} />
                  <div className="px-6 py-4">
                    <div className="font-bold text-xl mb-2">{item.title}</div>
                    <p className="text-gray-700 text-base text-center">
                      {item.quantity} × {item.price.value} {item.price.currency}
                    </p>
                    <div className="flex justify-center gap-2 mt-2">
                      <button
                        className="bg-gray-300 px-2 py-1 rounded"
                        onClick={() => onUpdateQty(item.itemId, 'decrease')}
                      >
                        −
                      </button>
                      <button
                        className="bg-gray-300 px-2 py-1 rounded"
                        onClick={() => onUpdateQty(item.itemId, 'increase')}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <h3 className="text-lg text-blue-600 flex justify-center mt-6">
            Total: {totalPrice.toFixed(2)} {cart[0]?.price?.currency}
          </h3>

          <div className="flex justify-center mt-4">
            <button
              onClick={() => {
  if (window.confirm('Are you sure you want to clear your cart?')) {
    onClearCart();
  }
}}
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
};


export default CheckOut;