import { useState } from "react";
import ProductCard from "./components/ProductCard";
import ProductDetail from "./components/ProductDetail";
import ProductForm from "./components/ProductForm";
import CartDrawer from "./components/CartDrawer";
import "./App.css";

const initialProducts = [
  {
    id: 1,
    name: "Pizza",
    category: "Food",
    price: 350.0,
    quantity: 15,
    rating: 5,
    description: "Classic Italian pizza with rich tomato sauce, melted mozzarella, and savory salami toppings.",
    specification: "12-inch, wood-fired crust, serves 2-3",
    image: "https://www.tillamook.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2Fj8tkpy1gjhi5%2F5OvVmigx6VIUsyoKz1EHUs%2Fb8173b7dcfbd6da341ce11bcebfa86ea%2FSalami-pizza-hero.jpg&w=3840&q=75"
  },
  {
    id: 2,
    name: "Burger",
    category: "Food",
    price: 100.0,
    quantity: 20,
    rating: 4.5,
    description: "Juicy beef patty stacked with fresh lettuce, tomato, and pickles in a toasted brioche bun.",
    specification: "Single beef patty, 200g, brioche bun",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_GlzcLIIfvJJ9AMhtm94udzvGgayZG7M3tA&s"
  },
  {
    id: 3,
    name: "Fries",
    category: "Food",
    price: 70.0,
    quantity: 3,
    rating: 5,
    description: "Golden crispy fries seasoned with sea salt, perfectly crunchy on the outside and fluffy inside.",
    specification: "Regular serving, 150g, sea salt seasoned",
    image: "https://www.allrecipes.com/thmb/8_B6OD1w6h1V0zPi8KAGzD41Kzs=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/50223-homemade-crispy-seasoned-french-fries-VAT-Beauty-4x3-789ecb2eaed34d6e879b9a93dd56a50a.jpg"
  },
  {
    id: 4,
    name: "Orange Juice",
    category: "Drinks",
    price: 50.0,
    quantity: 30,
    rating: 5,
    description: "Freshly squeezed orange juice, packed with vitamin C and natural sweetness.",
    specification: "500ml cup, no added sugar, served chilled",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8"
  },
  {
    id: 5,
    name: "Lemon Juice",
    category: "Drinks",
    price: 50.0,
    quantity: 4,
    rating: 5,
    description: "Refreshing lemon juice with a perfect balance of tartness and sweetness.",
    specification: "500ml cup, freshly squeezed, served chilled",
    image: "https://cdn.healthyrecipes101.com/recipes/images/juices/honey-lemon-juice-clakvj9x4008qpw1b29fr9p11.webp"
  },
  {
    id: 6,
    name: "Coke",
    category: "Drinks",
    price: 40.0,
    quantity: 40,
    rating: 5,
    description: "Classic Coca-Cola, a refreshing carbonated beverage with a unique taste.",
    specification: "355ml can, served chilled",
    image: "https://i5.walmartimages.com/asr/3a8d94fc-4473-4698-9533-06ede860f5d1.6130a7cfd8e44946045d4c1cab693465.jpeg"
  },
  {
    id: 7,
    name: "Beer",
    category: "Drinks",
    price: 50.0,
    quantity: 18,
    rating: 5,
    description: "Chilled beer with a crisp and refreshing taste, perfect for social gatherings.",
    specification: "330ml bottle, served chilled",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKUD_0QS8NQTReDsyePjz00XFhvyomzynTUA&s"
  },
  {
    id: 8,
    name: "Ice Cream",
    category: "Desserts",
    price: 70.0,
    quantity: 4,
    rating: 5,
    description: "Creamy ice cream in a variety of flavors, perfect for a sweet treat on a hot day.",
    specification: "Single scoop, choice of flavor, 100ml cup",
    image: "https://images.stockcake.com/public/9/5/b/95b35c4b-ed3e-43bc-ab91-29903c80de40_large/delicious-ice-cream-stockcake.jpg"
  },
  {
    id: 9,
    name: "Cake",
    category: "Desserts",
    price: 120.0,
    quantity: 8,
    rating: 5,
    description: "Delicious layered cake with rich frosting, perfect for celebrations and special occasions.",
    specification: "One slice, red velvet, cream cheese frosting",
    image: "https://www.simplytrinicooking.com/wp-content/uploads/red-velvet-cake.jpg.webp"
  },
  {
    id: 10,
    name: "Halo-halo",
    category: "Desserts",
    price: 100.0,
    quantity: 10,
    rating: 5,
    description: "A refreshing Filipino dessert with a variety of flavors and toppings.",
    specification: "16oz cup, shaved ice, mixed toppings",
    image: "https://images.immediate.co.uk/production/volatile/sites/30/2024/12/Halo-Halo-12e653b.jpg"
  }
];

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [view, setView] = useState("list");
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const overallTotal = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleQuantityChange = (id, delta) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, quantity: Math.max(0, p.quantity + delta) }
          : p
      )
    );
  };

  const handleAddToCart = (product, qty) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, quantity: qty }];
    });
  };

  const handleRemoveFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddProduct = (newProduct) => {
    setProducts((prev) => [...prev, { ...newProduct, id: Date.now() }]);
    setView("list");
  };

  const handleViewDetail = (id) => {
    setSelectedProductId(id);
    setView("detail");
  };

  const handleBackToList = () => {
    setView("list");
    setSelectedProductId(null);
  };

  const selectedProduct = products.find((p) => p.id === selectedProductId);

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-brand">
          <h1>Kester Store</h1>
          <p>Inventory &amp; sales overview</p>
        </div>

        <div className="app-header-actions">
          <button className="cart-fab" onClick={() => setCartOpen(true)}>
            Cart <span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </header>

      {cartOpen && (
        <CartDrawer
          cartItems={cartItems}
          onRemove={handleRemoveFromCart}
          onClose={() => setCartOpen(false)}
          totalPrice={cartTotal}
        />
      )}

      {view === "list" && (
        <>
          <div className="summary-bar">
            <div className="summary-card">
              <span className="summary-label">Total Products</span>
              <span className="summary-value">{products.length}</span>
            </div>
            <div className="summary-card">
              <span className="summary-label">Overall Inventory Value</span>
              <span className="summary-value">₱{overallTotal.toFixed(2)}</span>
            </div>
            <button className="add-product-btn" onClick={() => setView("add")}>
              + Add Product
            </button>
          </div>

          <div className="category-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`category-btn ${selectedCategory === cat ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuantityChange={handleQuantityChange}
                onAddToCart={handleAddToCart}
                onViewDetail={handleViewDetail}
              />
            ))}
          </div>
        </>
      )}

      {view === "detail" && selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onBack={handleBackToList}
          onQuantityChange={handleQuantityChange}
          onAddToCart={handleAddToCart}
        />
      )}

      {view === "add" && (
        <ProductForm
          onAddProduct={handleAddProduct}
          onCancel={handleBackToList}
        />
      )}
    </div>
  );
}

export default App;