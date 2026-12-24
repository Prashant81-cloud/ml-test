import "./home.css";
import { useMemo, useState } from "react";

const categories = [
  {
    name: "Home refresh",
    note: "Little upgrades, big comfort",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Tech finds",
    note: "Smart picks for every day",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Style edit",
    note: "Made for your kind of day",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "For the outdoors",
    note: "Take the scenic route",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=700&q=85",
  },
];

const products = [
  {
    name: "Everyday wireless headphones",
    category: "Tech",
    price: 39.99,
    rating: "4.8",
    badge: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Stoneware coffee set",
    category: "Home",
    price: 24.5,
    rating: "4.7",
    badge: "JUST IN",
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fCCA3d?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Canvas day-trip backpack",
    category: "Outdoors",
    price: 48,
    rating: "4.9",
    badge: "TOP PICK",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Minimal everyday watch",
    category: "Style",
    price: 62,
    rating: "4.6",
    badge: "GREAT GIFT",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Soft-knit lounge throw",
    category: "Home",
    price: 35.99,
    rating: "4.8",
    badge: "CUSTOMER LOVE",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Portable listening speaker",
    category: "Tech",
    price: 29.95,
    rating: "4.5",
    badge: "UNDER $30",
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85",
  },
];

const formatPrice = (price) => `$${price.toFixed(2)}`;

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m15.4 15.4 4.1 4.1" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.5L21 8H6" />
      <circle cx="9.5" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </svg>
  );
}

function App() {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cartCount, setCartCount] = useState(0);
  const [notice, setNotice] = useState("");

  const filteredProducts = useMemo(() => {
    const search = submittedQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      const matchesSearch =
        !search ||
        `${product.name} ${product.category} ${product.badge}`
          .toLowerCase()
          .includes(search);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, submittedQuery]);

  function handleSearch(event) {
    event.preventDefault();
    setSubmittedQuery(query);
    setActiveCategory("All");
    document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
  }

  function addToCart(productName) {
    setCartCount((count) => count + 1);
    setNotice(`${productName} added to your bag`);
    window.setTimeout(() => setNotice(""), 2400);
  }

  function chooseCategory(category) {
    const categoryMap = {
      "Home refresh": "Home",
      "Tech finds": "Tech",
      "Style edit": "Style",
      "For the outdoors": "Outdoors",
    };
    setActiveCategory(categoryMap[category] || "All");
    setSubmittedQuery("");
    setQuery("");
    document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <header>
        <div className="topbar">
          <a className="wordmark" href="#home" aria-label="ShopNest home">
            shopnest<span className="wordmark-dot">.</span>
          </a>
          <button className="delivery-link" type="button" onClick={() => setNotice("Delivery options coming soon")}>
            <span className="pin-icon" aria-hidden="true">⌖</span>
            <span><small>Delivering to</small><strong>Your neighborhood</strong></span>
          </button>
          <form className="search" role="search" onSubmit={handleSearch}>
            <label className="sr-only" htmlFor="site-search">Search ShopNest</label>
            <input
              id="site-search"
              type="search"
              placeholder="Search for something good..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button type="submit" aria-label="Search">
              <SearchIcon />
            </button>
          </form>
          <button className="account-link" type="button" onClick={() => setNotice("Your account is ready to set up")}>
            <small>Hello, shopper</small>
            <strong>Account & Lists</strong>
          </button>
          <button className="orders-link" type="button" onClick={() => setNotice("Your orders will appear here")}>
            <small>Need a hand?</small>
            <strong>Help & Orders</strong>
          </button>
          <button className="cart-link" type="button" onClick={() => setNotice(cartCount ? `You have ${cartCount} ${cartCount === 1 ? "item" : "items"} in your bag` : "Your bag is waiting for something good")}>
            <span className="cart-icon-wrap"><CartIcon /><b>{cartCount}</b></span>
            <strong>Bag</strong>
          </button>
        </div>
        <nav className="nav-strip" aria-label="Main navigation">
          <a href="#departments">☰ <span>Browse all</span></a>
          <a href="#featured">Today’s finds</a>
          <a href="#featured" onClick={() => setActiveCategory("Home")}>Home & living</a>
          <a href="#featured" onClick={() => setActiveCategory("Tech")}>Tech</a>
          <a href="#featured" onClick={() => setActiveCategory("Style")}>Style</a>
          <a href="#about">Our story</a>
          <span className="nav-message">Good things, delivered with care <span aria-hidden="true">✦</span></span>
        </nav>
      </header>

      <main id="home">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <span className="eyebrow"><span aria-hidden="true">✦</span> A little joy goes a long way</span>
            <h1 id="hero-title">Find your next<br />favorite thing.</h1>
            <p>Thoughtful everyday finds, good prices, and a little something for every kind of day.</p>
            <a className="primary-button" href="#departments">Explore the edit <span aria-hidden="true">→</span></a>
            <div className="hero-proof"><span aria-hidden="true">★★★★★</span> Loved by curious shoppers everywhere</div>
          </div>
          <div className="hero-photo" role="img" aria-label="Warm, inviting home filled with thoughtful details" />
          <div className="hero-note"><span className="note-sparkle">✳</span><span>Make room for<br /><strong>the good stuff.</strong></span></div>
          <div className="hero-pagination" aria-hidden="true"><i className="selected" /><i /><i /></div>
        </section>

        <section className="assurances" aria-label="Shop with confidence">
          <div><span className="assurance-icon">↗</span><span><strong>Picked with purpose</strong><small>Useful things, lovely details</small></span></div>
          <div><span className="assurance-icon">♡</span><span><strong>Easy, thoughtful gifting</strong><small>A little delight for someone</small></span></div>
          <div><span className="assurance-icon">◎</span><span><strong>Here when you need us</strong><small>Friendly help, no fuss</small></span></div>
        </section>

        <section className="section categories-section" id="departments">
          <div className="section-heading">
            <div><span className="section-kicker">A good place to start</span><h2>Find your kind of thing</h2></div>
            <a href="#featured" onClick={() => setActiveCategory("All")}>See all picks <span aria-hidden="true">→</span></a>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <button
                className={`category-card category-card-${index + 1}`}
                key={category.name}
                type="button"
                onClick={() => chooseCategory(category.name)}
                style={{ backgroundImage: `linear-gradient(180deg, transparent 34%, rgba(12, 21, 26, .72) 100%), url("${category.image}")` }}
              >
                <span className="category-copy"><strong>{category.name}</strong><small>{category.note}</small></span>
                <span className="category-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </section>

        <section className="section featured-section" id="featured">
          <div className="section-heading">
            <div><span className="section-kicker">{submittedQuery ? "Search results" : "A few things we love"}</span><h2>{submittedQuery ? `Results for “${submittedQuery}”` : "Good finds, right now"}</h2></div>
            <div className="filters" aria-label="Filter products by category">
              {["All", "Home", "Tech", "Style", "Outdoors"].map((category) => (
                <button
                  type="button"
                  key={category}
                  className={activeCategory === category ? "filter active" : "filter"}
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                >{category}</button>
              ))}
            </div>
          </div>
          {filteredProducts.length ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <article className="product-card" key={product.name}>
                  <div className="product-image-wrap">
                    <img src={product.image} alt={product.name} loading="lazy" />
                    <span className="product-badge">{product.badge}</span>
                    <button className="favorite-button" type="button" aria-label={`Save ${product.name}`} onClick={() => setNotice(`${product.name} saved to your favorites`)}>♡</button>
                  </div>
                  <div className="product-info">
                    <span className="product-category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <div className="product-meta"><span className="rating">★ <span>{product.rating}</span></span><strong>{formatPrice(product.price)}</strong></div>
                    <button className="add-button" type="button" onClick={() => addToCart(product.name)}>Add to bag <span aria-hidden="true">+</span></button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state"><span aria-hidden="true">⌕</span><h3>No finds just yet</h3><p>Try another search or browse all of our picks.</p><button type="button" onClick={() => { setQuery(""); setSubmittedQuery(""); setActiveCategory("All"); }}>Show me everything</button></div>
          )}
        </section>

        <section className="newsletter">
          <div className="newsletter-sparkle" aria-hidden="true">✳</div>
          <div><span className="section-kicker">A nice note now and then</span><h2>A little good in your inbox.</h2><p>Fresh finds, thoughtful ideas, and the occasional very good deal. No noise.</p></div>
          <form onSubmit={(event) => { event.preventDefault(); setNotice("Thanks for joining the ShopNest list!"); }}>
            <label className="sr-only" htmlFor="email">Your email address</label>
            <input id="email" type="email" placeholder="Your email address" required />
            <button type="submit">Count me in <span aria-hidden="true">→</span></button>
          </form>
        </section>
      </main>

      <footer id="about">
        <div className="footer-main">
          <div className="footer-brand"><a className="wordmark" href="#home">shopnest<span className="wordmark-dot">.</span></a><p>A happier little corner of the internet for things you’ll actually love.</p></div>
          <div><strong>Explore</strong><a href="#departments">Departments</a><a href="#featured">Popular finds</a><a href="#featured">New arrivals</a></div>
          <div><strong>Here to help</strong><a href="#about">Contact us</a><a href="#about">Shipping & returns</a><a href="#about">FAQs</a></div>
          <div><strong>The fine print</strong><a href="#about">Privacy</a><a href="#about">Terms</a><span>Made for everyday discovery.</span></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} ShopNest. A demo storefront.</span><span>Thoughtful finds. Feel-good shopping.</span></div>
      </footer>
      {notice && <div className="toast" role="status">{notice}<button type="button" onClick={() => setNotice("")} aria-label="Dismiss">×</button></div>}
    </>
  );
}

export default App;
