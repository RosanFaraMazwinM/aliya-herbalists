import {useState, useContext} from 'react'
import Header from '../Header'
import CartContext from '../../context/CartContext'

import './index.css'

const productsList = [
  {
    id: 1,
    title: '24K Gold Serum',
    category: 'Skin Care',
    details: '30 ml · Anti-Aging & Glow',
    price: 250,
    imageUrl: '/images/gold-serum.jpg',
  },
  {
    id: 2,
    title: 'Hair Growth Oil',
    category: 'Hair Care',
    details: '200 ml · Comb Applicator',
    price: 380,
    imageUrl: '/images/hair-growth-oil.jpg',
  },
  {
    id: 3,
    title: 'ABC Soap',
    category: 'Skin Care',
    details: '100g · Apple, Beetroot, Carrot',
    price: 120,
    imageUrl: '/images/abc-soap.jpg',
  },
  {
    id: 4,
    title: 'Herbal Soap',
    category: 'Skin Care',
    details: '100g · Neem, Aloe & Turmeric',
    price: 100,
    imageUrl: '/images/herbal-soap.jpg',
  },
  {
    id: 5,
    title: 'Herbal Face Wash',
    category: 'Skin Care',
    details: '150 ml · Pore Refining',
    price: 200,
    imageUrl: '/images/face-wash.jpg',
  },
  {
    id: 6,
    title: 'Golden Pack Powder',
    category: 'Skin Care',
    details: '100g · Herbal Blend',
    price: 350,
    imageUrl: '/images/golden-pack.jpg',
  },
  {
    id: 7,
    title: 'Black Oil',
    category: 'Hair Care',
    details: '100 ml · Hair Nourishment',
    price: 500,
    imageUrl: '/images/black-oil.jpg',
  },
  {
    id: 8,
    title: 'Herbal Shampoo',
    category: 'Hair Care',
    details: '200 ml · Sensitive Scalp',
    price: 200,
    imageUrl: '/images/herbal-shampoo.jpg',
  },
  {
    id: 9,
    title: 'Beetroot Lipbalm',
    category: 'Lip & Sun',
    details: '15g · Natural Rosy Tint',
    price: 150,
    imageUrl: '/images/lipbalm.jpg',
  },
  {
    id: 10,
    title: 'Sunblock Cream',
    category: 'Lip & Sun',
    details: '50g · SPF 50+',
    price: 235,
    imageUrl: '/images/sunblock.jpg',
  },
]

const categories = ['All', 'Skin Care', 'Hair Care', 'Lip & Sun']

const Products = () => {
  const [searchInput, setSearchInput] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [sortOption, setSortOption] = useState('default')

  const {addCartItem} = useContext(CartContext)

  const filteredProducts = productsList
    .filter(
      product =>
        product.title.toLowerCase().includes(searchInput.toLowerCase()) &&
        (activeCategory === 'All' || product.category === activeCategory),
    )
    .sort((a, b) => {
      if (sortOption === 'low-to-high') {
        return a.price - b.price
      }

      if (sortOption === 'high-to-low') {
        return b.price - a.price
      }

      return 0
    })

  const onClickAddToCart = product => {
    addCartItem({...product, quantity: 1})
  }

  return (
    <>
      <Header />

      <div className="product-sections">
        <div className="shop-heading">
          <span className="shop-subtitle">NATURAL BEAUTY, NATURAL CARE</span>
          <h1>Our Herbal Collection</h1>
          <p>
            Discover the goodness of nature with our herbal skincare and
            haircare products.
          </p>
        </div>

        <div className="shop-controls">
          <input
            type="search"
            className="shop-search"
            placeholder="Search your favourite products..."
            value={searchInput}
            onChange={event => setSearchInput(event.target.value)}
          />

          <select
            className="shop-sort"
            value={sortOption}
            onChange={event => setSortOption(event.target.value)}
          >
            <option value="default">Sort By: Featured</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
          </select>
        </div>

        <div className="shop-categories">
          {categories.map(category => (
            <button
              type="button"
              key={category}
              className={
                activeCategory === category
                  ? 'category-button active-category'
                  : 'category-button'
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="shop-results">
          <h2>Explore Our Products</h2>
          <p>{filteredProducts.length} products available</p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="shop-products-grid">
            {filteredProducts.map(product => (
              <div className="shop-product-card" key={product.id}>
                <div className="shop-image-container">
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="shop-product-image"
                  />
                </div>

                <div className="shop-product-details">
                  <span className="shop-product-category">
                    {product.category}
                  </span>

                  <h3>{product.title}</h3>
                  <p className="shop-product-meta">{product.details}</p>

                  <p className="shop-product-price">
                    ₹{product.price.toFixed(2)}
                  </p>

                  <button
                    type="button"
                    className="shop-add-button"
                    onClick={() => onClickAddToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-products">
            <h3>No products found</h3>
            <p>Try another search or category.</p>
          </div>
        )}
      </div>
    </>
  )
}

export default Products
