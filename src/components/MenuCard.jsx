import { useState } from "react";

function MenuCard(props) {
  const [count, setCount] = useState(0);

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);

  const handleAddToCart = () => {
    if (count === 0) return;
    props.onAddToCart({ name: props.name, price: props.price, quantity: count });
    setCount(0);
  };

  return (
    <div className="menu-card">
      <div className="image-container">
        <img src={props.image} alt={props.name} />
      </div>

      <div className="info">
        <h2>NAME:</h2>
        <p>{props.name}</p>

        <h2>DESCRIPTION:</h2>
        <p className="description">{props.description}</p>

        <h2>PRICE:</h2>
        <p>₱{props.price.toFixed(2)}</p>

        <h2>RATING:</h2>
        <p>{props.rating}/10</p>
      </div>

      <div className="quantity">
        <button onClick={decrease} disabled={count === 0}>−</button>
        <span>{count}</span>
        <button onClick={increase}>+</button>
      </div>

      <button
        className="add-to-cart-btn"
        onClick={handleAddToCart}
        disabled={count === 0}
      >
        Add to Cart
      </button>
    </div>
  );
}


export default MenuCard;