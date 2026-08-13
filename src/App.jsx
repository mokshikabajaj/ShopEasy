import React from 'react';
import './App.css';

function App() {
  return (
    <div className="shop-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-logo">ShopEasy</div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <button className="login-btn">Login</button>
      </nav>

      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-content">
          <h1>Find products you love</h1>
          <p>Discover our latest products at amazing prices!</p>
          <button className="shop-now-btn">Shop Now</button>
        </div>
        <div className="hero-image">
          <img 
            src="https://i.pinimg.com/1200x/78/d5/96/78d596240149d3ec484b89b33b613429.jpg" 
            alt="Shopping Banner" 
          />
        </div>
      </header>

      {/* Products Section */}
      <main className="products-grid">
        <div className="product-card">
          <p className="product-category">Electronics</p>
          <h2 className="product-title">Product 1</h2>
          <p className="product-price">$10</p>
          <button className="buy-now-btn">Buy Now</button>
        </div>

        <div className="product-card">
          <p className="product-category">Home</p>
          <h2 className="product-title">Product 2</h2>
          <p className="product-price">$20</p>
          <button className="buy-now-btn">Buy Now</button>
        </div>

        <div className="product-card">
          <p className="product-category">Garden</p>
          <h2 className="product-title">Product 3</h2>
          <p className="product-price">$30</p>
          <button className="buy-now-btn">Buy Now</button>
        </div>

        <div className="product-card">
          <p className="product-category">Sports</p>
          <h2 className="product-title">Product 4</h2>
          <p className="product-price">$40</p>
          <button className="buy-now-btn">Buy Now</button>
        </div>
      </main>
    </div>
  );
}

export default App;