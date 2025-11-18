import VideoPlayer from './components/VideoPlayer';
import './App.css';

function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <h2>STEPZ</h2>
          </div>
          <ul className="nav-menu">
            <li><a href="#home">Home</a></li>
            <li><a href="#collection">Collection</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <div className="nav-actions">
            <button className="cart-btn">🛒</button>
            <button className="menu-toggle">☰</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1>ELEVATE YOUR GAME</h1>
          <p>Experience unparalleled performance with our latest athletic collection. Engineered for champions.</p>
          <div className="hero-buttons">
            <button className="btn-primary">Shop Now</button>
            <button className="btn-secondary">Watch Story</button>
          </div>
        </div>
        <div className="hero-visual">
          <VideoPlayer id="player1" publicId="Sport_Training" />
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>WHY CHOOSE STEPZ?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Maximum Performance</h3>
              <p>Advanced cushioning technology for ultimate comfort and energy return</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Durable Design</h3>
              <p>Premium materials built to withstand intense training sessions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Precision Fit</h3>
              <p>Anatomically designed for perfect support and mobility</p>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Preview */}
      <section className="collection-preview" id="collection">
        <div className="container">
          <h2>NEW ARRIVALS</h2>
          <div className="shoe-grid">
            <div className="shoe-card">
              <div className="shoe-image"></div>
              <h4>PRO RUNNER X</h4>
              <p>$149.99</p>
            </div>
            <div className="shoe-card">
              <div className="shoe-image"></div>
              <h4>TRAINER ELITE</h4>
              <p>$129.99</p>
            </div>
            <div className="shoe-card">
              <div className="shoe-image"></div>
              <h4>ULTRA BOOST</h4>
              <p>$169.99</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>STEPZ</h3>
              <p>Redefining athletic footwear since 2024</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#collection">Shop</a></li>
                <li><a href="#about">About</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Support</h4>
              <ul>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#shipping">Shipping</a></li>
                <li><a href="#returns">Returns</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;