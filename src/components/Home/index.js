import {useState} from 'react'
import {Link} from 'react-router-dom'
import Header from '../Header'

import './index.css'
import CartContext from '../../context/CartContext'

const productsList = [
  {
    id: 1,
    title: '24K Gold Serum',
    category: 'Skin Care',
    details: '30 ml · Anti-Aging & Glow',
    price: 250,
    description:
      'Infused with natural herbs and 24K gold for skin radiance and smooth tone.',
    imageUrl: '/images/gold-serum.jpg',
  },
  {
    id: 2,
    title: 'Hair Growth Oil',
    category: 'Hair Care',
    details: '200 ml · Comb Applicator',
    price: 380,
    description:
      'Pure organic actives to reduce hair fall and support thicker, longer hair.',
    imageUrl: '/images/hair-growth-oil.jpg',
  },
  {
    id: 3,
    title: 'ABC Soap',
    category: 'Skin Care',
    details: '100g · Apple, Beetroot, Carrot',
    price: 120,
    description:
      'Handcrafted herbal bar with natural fruit ingredients for daily care.',
    imageUrl: '/images/abc-soap.jpg',
  },
  {
    id: 4,
    title: 'Herbal Soap',
    category: 'Skin Care',
    details: '100g · Neem, Aloe & Turmeric',
    price: 100,
    description: 'Pure herbal cleansing bar with neem, aloe and turmeric.',
    imageUrl: '/images/herbal-soap.jpg',
  },
  {
    id: 5,
    title: 'Herbal Face Wash',
    category: 'Skin Care',
    details: '150 ml · Pore Refining',
    price: 200,
    description:
      'A refreshing herbal cleanser for your everyday skincare routine.',
    imageUrl: '/images/face-wash.jpg',
  },
  {
    id: 6,
    title: 'Golden Pack Powder',
    category: 'Skin Care',
    details: '100g · Herbal Blend',
    price: 350,
    description:
      'Finely milled natural herbal mask powder for weekly skincare.',
    imageUrl: '/images/golden-pack.jpg',
  },
  {
    id: 7,
    title: 'Black Oil',
    category: 'Hair Care',
    details: '100 ml · Hair Nourishment',
    price: 500,
    description: 'A herbal hair oil formulated to nourish your roots.',
    imageUrl: '/images/black-oil.jpg',
  },
  {
    id: 8,
    title: 'Herbal Shampoo',
    category: 'Hair Care',
    details: '200 ml · Sensitive Scalp',
    price: 200,
    description:
      'A gentle herbal cleanser for smoother, healthier-looking hair.',
    imageUrl: '/images/herbal-shampoo.jpg',
  },
  {
    id: 9,
    title: 'Beetroot Lipbalm',
    category: 'Lip & Sun',
    details: '15g · Natural Rosy Tint',
    price: 150,
    description: 'A nourishing beetroot balm for soft and moisturised lips.',
    imageUrl: '/images/lipbalm.jpg',
  },
  {
    id: 10,
    title: 'Sunblock Cream',
    category: 'Lip & Sun',
    details: '50g · SPF 50+',
    price: 235,
    description: 'Daily sun protection with botanical extracts.',
    imageUrl: '/images/sunblock.jpg',
  },
]

const categories = ['All', 'Skin Care', 'Hair Care', 'Lip & Sun']

const categoryCounts = {
  All: 10,
  'Skin Care': 5,
  'Hair Care': 3,
  'Lip & Sun': 2,
}

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const addProductToCart = (cartContext, product) => {
    cartContext.addCartItem({
      ...product,
      quantity: 1,
    })
  }

  const filteredProducts =
    activeCategory === 'All'
      ? productsList
      : productsList.filter(
          eachProduct => eachProduct.category === activeCategory,
        )

  return (
    <>
      <Header />

      <div className="home-page">
        {/* Hero Section */}
        <section className="home-container">
          <div className="home-content">
            <p className="home-overline">100% NATURAL HERBAL FORMULATIONS</p>

            <h1 className="home-heading">
              Pure herbal care,
              <br />
              crafted for daily rituals.
            </h1>

            <p className="home-description">
              Discover the beauty of natural care with Aliya Herbalist. Explore
              our handcrafted soaps, nourishing hair oils, radiance serums and
              everyday skincare essentials.
            </p>

            <div className="home-buttons">
              <Link to="/products" className="home-shop-link">
                Shop All Products
              </Link>

              <a href="#herbal-story" className="home-explore-link">
                Explore Our Craft
              </a>
            </div>

            <div className="home-trust-text">
              <span>✦</span> Thoughtfully made with natural actives
            </div>
          </div>

          <div className="home-image-container">
            <img
              src="/images/aliya-hero.jpg"
              alt="Aliya Herbal natural skincare collection"
              className="home-desktop-img"
            />

            <div className="hero-image-label">
              <span>THE ART OF NATURAL CARE</span>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="featured-section">
          <div className="section-heading">
            <p className="section-overline">CUSTOMER FAVOURITES</p>
            <h2>Our Bestsellers</h2>
            <p>Discover the essentials loved by our customers.</p>
          </div>

          <div className="featured-products">
            <Link to="/products" className="featured-product-card">
              <img src="/images/gold-serum.jpg" alt="24K Gold Serum" />
              <div className="featured-product-info">
                <span>BESTSELLER · SKIN</span>
                <h3>24K Gold Serum</h3>
                <p>30 ml · Rs.250.00</p>
              </div>
            </Link>

            <Link to="/products" className="featured-product-card">
              <img src="/images/hair-growth-oil.jpg" alt="Hair Growth Oil" />
              <div className="featured-product-info">
                <span>BESTSELLER · HAIR</span>
                <h3>Hair Growth Oil</h3>
                <p>200 ml · Rs.380.00</p>
              </div>
            </Link>
          </div>
        </section>

        {/* Product Collection */}
        <section className="collection-section" id="collection">
          <div className="section-heading">
            <p className="section-overline">NATURE IN EVERY BOTTLE</p>
            <h2>The Apothecary Collection</h2>
            <p>
              Explore our collection of thoughtfully crafted herbal
              formulations.
            </p>
          </div>

          <div className="category-filters">
            {categories.map(eachCategory => (
              <button
                type="button"
                key={eachCategory}
                className={
                  activeCategory === eachCategory
                    ? 'category-button active-category'
                    : 'category-button'
                }
                onClick={() => setActiveCategory(eachCategory)}
              >
                {eachCategory} ({categoryCounts[eachCategory]})
              </button>
            ))}
          </div>

          <div className="products-grid">
            {filteredProducts.map(eachProduct => (
              <div className="home-product-card" key={eachProduct.id}>
                <Link to="/products" className="product-image-link">
                  <div className="product-image-container">
                    <img
                      src={eachProduct.imageUrl}
                      alt={eachProduct.title}
                      className="home-product-image"
                    />
                  </div>
                </Link>

                <div className="home-product-details">
                  <span className="product-category">
                    {eachProduct.category}
                  </span>

                  <h3>{eachProduct.title}</h3>

                  <p className="product-meta">{eachProduct.details}</p>

                  <p className="product-price">
                    Rs.{eachProduct.price.toFixed(2)}
                  </p>

                  <p className="product-description">
                    {eachProduct.description}
                  </p>

                  <Link to="/products" className="product-shop-link">
                    Explore Product →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Herbal Story */}
        <section className="herbal-story-section" id="herbal-story">
          <div className="story-content">
            <p className="section-overline">OUR PHILOSOPHY</p>
            <h2>Rooted in Pure Herbalism</h2>
            <p>
              Every Aliya Herbalist product is thoughtfully crafted around
              natural botanicals, bringing the goodness of herbal care into your
              everyday routine.
            </p>
          </div>

          <div className="story-features">
            <div className="story-feature">
              <span className="story-icon">✿</span>
              <h3>Natural Actives</h3>
              <p>Fruit extracts, neem, turmeric and botanical oils.</p>
            </div>

            <div className="story-feature">
              <span className="story-icon">❋</span>
              <h3>Small-Batch Freshness</h3>
              <p>Thoughtfully prepared soaps and nourishing oils.</p>
            </div>

            <div className="story-feature">
              <span className="story-icon">✧</span>
              <h3>Complete Daily Ritual</h3>
              <p>Everyday essentials for skin, hair and sun care.</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="home-footer">
          <h2>Aliya Herbalist</h2>
          <p>
            Pure herbal skincare and haircare, thoughtfully crafted with natural
            actives.
          </p>

          <div className="footer-links">
            <Link to="/products">All Products</Link>
            <a href="#herbal-story">Herbal Craft</a>
          </div>

          <p className="copyright-text">
            © 2026 Aliya Herbals. All rights reserved.
          </p>
        </footer>
      </div>
    </>
  )
}

export default Home
