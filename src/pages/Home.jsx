import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import DishCard from '../components/DishCard';
import menuData from '../data/menu.json';

function mapMealToDish(meal) {
  let numericId = Number(meal.idMeal);
  if (Number.isNaN(numericId)) {
    numericId = 52772;
  }

  let isVeg = false;
  if (meal.strCategory === 'Vegetarian' || meal.strCategory === 'Vegan') {
    isVeg = true;
  }

  let category = 'Special';
  if (meal.strCategory) {
    category = meal.strCategory;
  }

  let area = 'Global';
  if (meal.strArea) {
    area = meal.strArea;
  }

  return {
    id: `api-${meal.idMeal}`,
    name: meal.strMeal,
    image: meal.strMealThumb,
    category,
    isVeg,
    price: 149 + (numericId % 16) * 20,
    rating: Number((4.2 + (numericId % 7) * 0.1).toFixed(1)),
    reviewsCount: 45 + (numericId % 95),
    prepTime: `${20 + (numericId % 4) * 5} mins`,
    description: `${area} specialty freshly prepared to order in our kitchen.`,
  };
}

export default function Home() {
  const { openSurprise } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [dishes, setDishes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [isOfflineMode, setIsOfflineMode] = useState(false);

  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput.trim());
    }, 450);

    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    if (isOfflineMode) {
      return;
    }

    const controller = new AbortController();

    async function fetchMenuDishes() {
      setIsLoading(true);
      setError(null);

      try {
        const encodedQuery = encodeURIComponent(searchQuery);
        const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodedQuery}`;
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Unable to fetch menu (HTTP ${response.status}).`);
        }

        const data = await response.json();
        if (Array.isArray(data.meals)) {
          const mappedDishes = data.meals.map(mapMealToDish);
          setDishes(mappedDishes);
        } else {
          setDishes([]);
        }
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setError(err.message || 'Unable to connect to the live menu service.');
        setDishes([]);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchMenuDishes();

    return () => controller.abort();
  }, [searchQuery, retryCount, isOfflineMode]);

  const categories = useMemo(() => {
    const list = ['All'];
    for (const dish of dishes) {
      if (!list.includes(dish.category)) {
        list.push(dish.category);
      }
    }
    return list;
  }, [dishes]);

  const displayedDishes = useMemo(() => {
    let result = dishes;

    if (isOfflineMode && searchQuery !== '') {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter((dish) => {
        const matchesName = dish.name.toLowerCase().includes(lowerQuery);
        const matchesCategory = dish.category.toLowerCase().includes(lowerQuery);
        const matchesDescription = dish.description.toLowerCase().includes(lowerQuery);
        return matchesName || matchesCategory || matchesDescription;
      });
    }

    if (selectedCategory !== 'All') {
      result = result.filter((dish) => dish.category === selectedCategory);
    }

    return result;
  }, [dishes, selectedCategory, searchQuery, isOfflineMode]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput.trim());
    setSelectedCategory('All');
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setSearchQuery('');
    setSelectedCategory('All');
  };

  const handleRetryApi = () => {
    setIsOfflineMode(false);
    setSelectedCategory('All');
    setRetryCount((prev) => prev + 1);
  };

  const handleLoadOfflineMenu = () => {
    setIsOfflineMode(true);
    setError(null);
    setIsLoading(false);
    setSelectedCategory('All');
    setDishes(menuData);
  };

  const handleCopyCoupon = () => {
    navigator.clipboard.writeText('CRAVE50');
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };

  return (
    <main className="home-page">
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-badge">🍽️ Fast &amp; Fresh Food Delivery</span>

            <h1 id="hero-title" className="hero-title">
              Delicious Food Delivered Straight To Your Door
            </h1>

            <p className="hero-subtitle">
              Craving something good? Choose from our freshly prepared artisan burgers,
              wood-fired pizzas, authentic pastas, and desserts — delivered hot to your doorstep in 30 minutes.
            </p>

            <div className="hero-cta-group">
              <Link to="/menu" className="btn btn-primary btn-lg">
                Explore Full Menu →
              </Link>
              <button
                type="button"
                onClick={openSurprise}
                className="btn btn-surprise btn-lg"
              >
                Surprise Me 🎲
              </button>
              <Link to="/about" className="btn btn-secondary btn-lg">
                About Our Kitchen
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <strong className="stat-number">30 Mins</strong>
                <span className="stat-label">Average Delivery</span>
              </div>
              <div className="stat-divider" aria-hidden="true"></div>
              <div className="stat-item">
                <strong className="stat-number">4.8 / 5</strong>
                <span className="stat-label">Customer Rating</span>
              </div>
              <div className="stat-divider" aria-hidden="true"></div>
              <div className="stat-item">
                <strong className="stat-number">100%</strong>
                <span className="stat-label">Fresh &amp; Hygienic</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
                alt="Appetizing meal spread with burgers, pasta, and pizza"
                className="hero-main-img"
              />
              <div className="hero-image-note">
                <span className="note-dot" aria-hidden="true"></span>
                <span>Chef&apos;s Choice • Cooked Fresh Daily to Order</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-section" aria-labelledby="dishes-heading">
        <div className="section-container">
          <div className="section-header text-center">
            <span className="section-tag">
              {isOfflineMode ? 'Offline Kitchen Menu' : 'Live Kitchen Menu'}
            </span>
            <h2 id="dishes-heading" className="section-title">Popular Dishes &amp; Specialties</h2>
            <p className="section-desc">
              Search live dishes by name or filter by category and add straight to your cart.
            </p>
          </div>

          {isOfflineMode && (
            <div className="offline-mode-banner" role="status">
              <span>📦 Showing offline menu fallback ({menuData.length} local dishes).</span>
              <button type="button" className="btn btn-outline-sm" onClick={handleRetryApi}>
                Reconnect Live API
              </button>
            </div>
          )}

          <form onSubmit={handleSearchSubmit} className="specials-search-controls">
            <div className="search-bar-container">
              <span className="search-icon" aria-hidden="true">🔍</span>
              <input
                type="search"
                className="search-input"
                placeholder="Search dishes (e.g., chicken, pasta, paneer, dessert)..."
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  setSelectedCategory('All');
                }}
                aria-label="Search dishes"
              />
              {searchInput && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={handleResetFilters}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
            <button type="submit" className="btn btn-primary specials-search-btn">
              Search
            </button>
          </form>

          {!isLoading && !error && categories.length > 1 && (
            <div className="category-tabs" role="tablist" aria-label="Food category filter">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  className={`category-tab-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          )}

          {isLoading && (
            <div className="specials-loading-wrap" role="status" aria-live="polite">
              <div className="specials-spinner-row">
                <span className="loading-spinner" aria-hidden="true"></span>
                <span>Loading fresh dishes...</span>
              </div>
              <div className="dishes-grid">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="skeleton-card" aria-hidden="true">
                    <div className="skeleton-image"></div>
                    <div className="skeleton-body">
                      <div className="skeleton-line skeleton-line-short"></div>
                      <div className="skeleton-line"></div>
                      <div className="skeleton-line skeleton-line-med"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!isLoading && error && (
            <div className="specials-status-box specials-error-box" role="alert">
              <div className="empty-results-icon">⚠️</div>
              <h3 className="empty-results-title">Could Not Load Live Menu</h3>
              <p className="empty-results-text">{error}</p>
              <div className="error-actions-row">
                <button type="button" className="btn btn-primary" onClick={handleRetryApi}>
                  Retry
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleLoadOfflineMenu}>
                  Load Offline Menu
                </button>
              </div>
            </div>
          )}

          {!isLoading && !error && displayedDishes.length === 0 && (
            <div className="empty-results-box">
              <div className="empty-results-icon">🍽️</div>
              <h3 className="empty-results-title">No dishes found</h3>
              <p className="empty-results-text">
                We couldn&apos;t find any dishes matching your current search or category filter.
              </p>
              <button type="button" className="btn btn-primary" onClick={handleResetFilters}>
                Reset Search &amp; Filters
              </button>
            </div>
          )}

          {!isLoading && !error && displayedDishes.length > 0 && (
            <div className="dishes-grid">
              {displayedDishes.map((dish) => (
                <DishCard key={dish.id} dish={dish} />
              ))}
            </div>
          )}

          <div className="home-view-all-box text-center">
            <p>Looking for our complete selection with sorting, dietary filters, and reviews?</p>
            <Link to="/menu" className="btn btn-secondary">
              View All {menuData.length} Dishes →
            </Link>
          </div>
        </div>
      </section>

      <section className="how-it-works-section" aria-labelledby="how-it-works-heading">
        <div className="section-container">
          <div className="section-header text-center">
            <span className="section-tag">Easy Ordering</span>
            <h2 id="how-it-works-heading" className="section-title">How CraveKart Works</h2>
            <p className="section-desc">Order your favorite meals in three simple steps.</p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number" aria-hidden="true">1</div>
              <div className="step-icon" aria-hidden="true">📋</div>
              <h3 className="step-title">Choose Your Food</h3>
              <p className="step-desc">
                Browse our easy-to-read menu, check ingredients and ratings, and pick the meals you love.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number" aria-hidden="true">2</div>
              <div className="step-icon" aria-hidden="true">🛒</div>
              <h3 className="step-title">Add to Cart &amp; Order</h3>
              <p className="step-desc">
                Review your items in the cart, fill in your delivery address, and place your order in seconds.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number" aria-hidden="true">3</div>
              <div className="step-icon" aria-hidden="true">🛵</div>
              <h3 className="step-title">Fast Delivery</h3>
              <p className="step-desc">
                Our kitchen prepares your order fresh, and our delivery rider brings it hot to your door within 30 minutes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="promo-banner-section" aria-label="First order discount">
        <div className="section-container">
          <div className="promo-banner-card">
            <div className="promo-content">
              <span className="promo-tag">Special Offer</span>
              <h2 className="promo-title">Get ₹50 OFF Your Order!</h2>
              <p className="promo-text">
                Enjoy fresh and delicious meals at budget-friendly prices. Apply the coupon code
                during checkout on any order above ₹199.
              </p>

              <div className="promo-code-box">
                <span className="promo-code-label">Coupon Code:</span>
                <strong className="promo-code">CRAVE50</strong>
                <button
                  type="button"
                  className="btn btn-primary-sm copy-btn"
                  onClick={handleCopyCoupon}
                  aria-label="Copy discount code CRAVE50 to clipboard"
                >
                  {isCopied ? '✓ Copied!' : 'Copy Code'}
                </button>
              </div>
            </div>

            <div className="promo-image-box">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
                alt="Chef preparing fresh artisan pizzas"
                className="promo-img"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="features-section" aria-labelledby="why-us-heading">
        <div className="section-container">
          <div className="section-header text-center">
            <span className="section-tag">Our Promise</span>
            <h2 id="why-us-heading" className="section-title">Why Foodies Love CraveKart</h2>
            <p className="section-desc">
              We focus on fresh taste, hygienic prep, and fast delivery so you can order with peace of mind.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-box" aria-hidden="true">🥦</div>
              <h3 className="feature-title">Fresh Daily Ingredients</h3>
              <p className="feature-text">
                Vegetables and ingredients sourced every morning from trusted local markets for maximum freshness.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-box" aria-hidden="true">👨‍🍳</div>
              <h3 className="feature-title">Cooked to Order</h3>
              <p className="feature-text">
                Every dish is prepared fresh upon receiving your order by passionate, experienced cooks.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-box" aria-hidden="true">⚡</div>
              <h3 className="feature-title">30-Minute Fast Delivery</h3>
              <p className="feature-text">
                Efficient kitchen turnaround and direct delivery to make sure your food arrives steaming hot.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-box" aria-hidden="true">🧼</div>
              <h3 className="feature-title">Hygienic &amp; Safe</h3>
              <p className="feature-text">
                Prepared in clean, inspected kitchens with secure tamper-proof packaging for safety.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
