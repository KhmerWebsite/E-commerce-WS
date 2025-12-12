import React, { useState } from 'react';
import './card.css';

const Card = ({ cartItems }) => {
  const [items, setItems] = useState(
    cartItems.map(item => ({ ...item, quantity: 1 }))
  );

  const increaseQty = (index) => {
    const updated = [...items];
    updated[index].quantity += 1;
    setItems(updated);
  };

  const decreaseQty = (index) => {
    const updated = [...items];
    if (updated[index].quantity > 1) {
      updated[index].quantity -= 1;
      setItems(updated);
    }
  };

  const removeItem = (index) => {
    const updated = [...items];
    updated.splice(index, 1);
    setItems(updated);
  };

  const totalPrice = items.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  return (
    <div className="cart">
      <h2>🛒 Your Cart</h2>
      {items.length === 0 ? (
        <p>No items add to cart.</p>
      ) : (
        <>
          <div className="cart-grid">
            {items.map((item, index) => (
              <div className="cart-box" key={index}>
                <img src={item.image} alt={item.Name} className="cart-img" />
                <div className="cart-info">
                  <h3>{item.Name}</h3>
                  <p>Price: ${item.price}</p>
                  <div className="qty-controls">
                    <button onClick={() => decreaseQty(index)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQty(index)}>+</button>
                  </div>
                  <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
                  <button className="remove-btn" onClick={() => removeItem(index)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-total">
            <h3>Total: ${totalPrice.toFixed(2)}</h3>
          </div>
        </>
      )}
    </div>
  );
};

export default Card;