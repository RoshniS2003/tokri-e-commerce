
import { useEffect, useState } from "react";

import Header from "./components/Header";
import CategoryBar from "./components/CategoryBar";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import LoginModal from "./components/LoginModal";

import products from "./data/products";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  // Cart data from localStorage
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("tokri-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // Login user data from localStorage
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("tokri-user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [showCart, setShowCart] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  // Save cart
  useEffect(() => {
    localStorage.setItem("tokri-cart", JSON.stringify(cart));
  }, [cart]);

  // Save login user
  useEffect(() => {
    if (user) {
      localStorage.setItem("tokri-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("tokri-user");
    }
  }, [user]);

  // Login / Signup success
  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setShowLogin(false);
  };

  // Logout
  const handleLogout = () => {
    setUser(null);
    alert("You have been logged out.");
  };

  // Add product to cart
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Increase / Decrease quantity
  const updateQuantity = (id, change) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove product
  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  // Search and category filtering
  let filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Sort products
  if (sortOrder === "low-high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  } else if (sortOrder === "high-low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  // Cart count
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Demo checkout
  const handleCheckout = () => {
    alert("Demo checkout only. No real payment is taken.");
    setCart([]);
    setShowCart(false);
  };

  return (
    <>
      {/* Header */}
      <Header
        search={search}
        setSearch={setSearch}
        cartCount={cartCount}
        onLogin={() => setShowLogin(true)}
        onCart={() => setShowCart(true)}
        user={user}
        onLogout={handleLogout}
      />

      {/* Categories */}
      <CategoryBar
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <main>
        {/* Today's Offers */}
        <section className="offer-banner">
          <div className="offer-content">
            <span className="offer-tag">
              TODAY'S SPECIAL
            </span>

            <h1>Big Savings, Better Living!</h1>

            <p>
              Shop your everyday favourites at amazing prices.
            </p>

            <button
              onClick={() =>
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore Offers
            </button>
          </div>

          <div className="offer-image">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=700"
              alt="Fresh groceries"
            />
          </div>
        </section>

        {/* Promotional Categories */}
        <section className="promo-grid">
          <div className="promo-card grocery-promo">
            <h2>Fresh Groceries</h2>
            <p>Everyday essentials at great prices.</p>

            <button
              onClick={() => setSelectedCategory("Grocery")}
            >
              Shop Now
            </button>
          </div>

          <div className="promo-card gadget-promo">
            <h2>Latest Electronics</h2>
            <p>Upgrade your everyday lifestyle.</p>

            <button
              onClick={() => setSelectedCategory("Electronics")}
            >
              Explore
            </button>
          </div>
        </section>

        {/* Products */}
        <section className="products-section" id="products">
          <div className="section-heading">
            <div>
              <h2>Our Products</h2>
              <p>Discover products you'll love.</p>
            </div>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="default">Default</option>
              <option value="low-high">
                Price: Low to High
              </option>
              <option value="high-low">
                Price: High to Low
              </option>
            </select>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => {
                const cartItem = cart.find(
                  (item) => item.id === product.id
                );

                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={addToCart}
                    quantity={cartItem ? cartItem.quantity : 0}
                    onUpdateQuantity={updateQuantity}
                    onViewCart={() => setShowCart(true)}
                    onRemove={removeFromCart}
                  />
                );
              })}
            </div>
          ) : (
            <p className="no-products">
              No products found.
            </p>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-perks">
          <div>
            <span>🚚</span>
            <h3>Free Delivery</h3>
            <p>On orders of ₹499 or more</p>
          </div>

          <div>
            <span>↩️</span>
            <h3>Easy Returns</h3>
            <p>7-day return policy</p>
          </div>

          <div>
            <span>🛍️</span>
            <h3>Shop with Ease</h3>
            <p>Your everyday shopping partner</p>
          </div>
        </div>

        <div className="footer-bottom">
          <h2>🛒 Tokri</h2>
          <p>© 2026 Tokri. All rights reserved.</p>
        </div>
      </footer>

      {/* Shopping Cart */}
      {showCart && (
        <Cart
          cart={cart}
          onClose={() => setShowCart(false)}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
          onCheckout={handleCheckout}
        />
      )}

      {/* Login Modal */}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
}

export default App;
