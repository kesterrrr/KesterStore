import { useState } from "react";
import MenuCard from "./components/MenuCard";
import CartDrawer from "./components/CartDrawer";
import "./components/MenuCard.css";

const menuItems = [
  {
    id: 1,
    name: "Pizza",
    price: 350.00,
    rating: 10,
    category: "Food",
    description: "Classic Italian pizza with rich tomato sauce, melted mozzarella, and savory salami toppings.",
    image: "https://www.tillamook.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2Fj8tkpy1gjhi5%2F5OvVmigx6VIUsyoKz1EHUs%2Fb8173b7dcfbd6da341ce11bcebfa86ea%2FSalami-pizza-hero.jpg&w=3840&q=75"
  },
  {
    id: 2,
    name: "Burger",
    price: 100.00,
    rating: 9,
    category: "Food",
    description: "Juicy beef patty stacked with fresh lettuce, tomato, and pickles in a toasted brioche bun.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_GlzcLIIfvJJ9AMhtm94udzvGgayZG7M3tA&s"
  },
  {
    id: 3,
    name: "Fries",
    price: 70.00,
    rating: 10,
    category: "Food",
    description: "Golden crispy fries seasoned with sea salt, perfectly crunchy on the outside and fluffy inside.",
    image: "https://www.allrecipes.com/thmb/8_B6OD1w6h1V0zPi8KAGzD41Kzs=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/50223-homemade-crispy-seasoned-french-fries-VAT-Beauty-4x3-789ecb2eaed34d6e879b9a93dd56a50a.jpg"
  },
  {
    id: 4,
    name: "Orange Juice",
    price: 50.00,
    rating: 10,
    category: "Drinks",
    description: "Freshly squeezed orange juice, packed with vitamin C and natural sweetness.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8"
  },
  {
    id: 5,
    name: "Lemon Juice",
    price: 50.00,
    rating: 10,
    category: "Drinks",
    description: "Refreshing lemon juice with a perfect balance of tartness and sweetness.",
    image: "https://cdn.healthyrecipes101.com/recipes/images/juices/honey-lemon-juice-clakvj9x4008qpw1b29fr9p11.webp"
  },
  {
    id: 6,
    name: "Coke",
    price: 40.00,
    rating: 10,
    category: "Drinks",
    description: "Classic Coca-Cola, a refreshing carbonated beverage with a unique taste.",
    image: "https://i5.walmartimages.com/asr/3a8d94fc-4473-4698-9533-06ede860f5d1.6130a7cfd8e44946045d4c1cab693465.jpeg"
  },
  {
    id: 7,
    name: "Beer",
    price: 50.00,
    rating: 10,
    category: "Drinks",
    description: "Chilled beer with a crisp and refreshing taste, perfect for social gatherings.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKUD_0QS8NQTReDsyePjz00XFhvyomzynTUA&s"
  },
  {
    id: 8,
    name: "Ice Cream",
    price: 70.00,
    rating: 10,
    category: "Desserts",
    description: "Creamy ice cream in a variety of flavors, perfect for a sweet treat on a hot day.",
    image: "https://images.stockcake.com/public/9/5/b/95b35c4b-ed3e-43bc-ab91-29903c80de40_large/delicious-ice-cream-stockcake.jpg"
  },
  {
    id: 9,
    name: "Cake",
    price: 120.00,
    rating: 10,
    category: "Desserts",
    description: "Delicious layered cake with rich frosting, perfect for celebrations and special occasions.",
    image: "https://www.simplytrinicooking.com/wp-content/uploads/red-velvet-cake.jpg.webp"
  },
  {
    id: 10,
    name: "Halo-halo",
    price: 100.00,
    rating: 10,
    category: "Desserts",
    description: "A refreshing Filipino dessert with a variety of flavors and toppings.",
    image: "https://images.immediate.co.uk/production/volatile/sites/30/2024/12/Halo-Halo-12e653b.jpg"
  }
];

const categories = ["All", "Food", "Drinks", "Desserts"];

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const handleAddToCart = ({ name, price, quantity }) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.name === name);
      if (existing) {
        return prev.map(item =>
          item.name === name
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { name, price, quantity }];
    });
  };

  const handleRemoveFromCart = (name) => {
    setCartItems(prev => prev.filter(item => item.name !== name));
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const filteredItems = selectedCategory === "All"
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div>
      <header className="site-header">
        <div className="site-logo">🍽️</div>
        <div className="site-brand">
          <h1>Kester's Kitchen</h1>
          <p>Fresh & Delicious</p>
        </div>
      </header>

      <button className="cart-fab" onClick={() => setCartOpen(true)} disabled={totalCount === 0}>
        🛒 <span className="cart-count">{totalCount}</span>
      </button>

      {cartOpen && (
        <CartDrawer
          cartItems={cartItems}
          onRemove={handleRemoveFromCart}
          onClose={() => setCartOpen(false)}
          totalPrice={totalPrice}
        />
      )}

      <div className="category-bar">
        {categories.map(cat => (
          <button
            key={cat}
            className={`category-btn ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="menu-container">
        {filteredItems.map(item => (
          <MenuCard
            key={item.id}
            {...item}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default App;