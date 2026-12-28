import {Link, withRouter} from 'react-router-dom'

import {logoutUser} from '../../services/api'
import CartContext from '../../context/CartContext'

import './index.css'

const Header = props => {
  const onClickLogout = async () => {
    const {history} = props

    try {
      await logoutUser()
      history.replace('/login')
    } catch (error) {
      console.error('Logout failed:', error)
      window.alert('Unable to log out. Please try again.')
    }
  }

  const renderCartItemsCount = () => (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value
        const cartItemsCount = cartList.length

        return (
          <>
            {cartItemsCount > 0 ? (
              <span className="cart-count-badge">{cartItemsCount}</span>
            ) : null}
          </>
        )
      }}
    </CartContext.Consumer>
  )

  return (
    <nav className="nav-header">
      <div className="nav-content">
        <div className="nav-bar-mobile-logo-container">
          <Link to="/">
            <img
              className="website-logo"
              src="/images/aliya-logo.jpg"
              alt="Aliya Herbals logo"
            />
          </Link>

          <button
            type="button"
            className="nav-mobile-btn"
            onClick={onClickLogout}
          >
            Logout
          </button>
        </div>

        <div className="nav-bar-large-container">
          <Link to="/" className="logo-container">
            <img
              className="website-logo"
              src="/images/aliya-logo.jpg"
              alt="Aliya Herbals"
            />
            <div className="brand-details">
              <h1 className="brand-name">Aliya Herbalist</h1>
            </div>
          </Link>

          <ul className="nav-menu">
            <li className="nav-menu-item">
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>

            <li className="nav-menu-item">
              <Link to="/products" className="nav-link">
                Shop
              </Link>
            </li>

            <li className="nav-menu-item">
              <Link to="/cart" className="nav-link">
                Cart
                {renderCartItemsCount()}
              </Link>
            </li>
          </ul>

          <button
            type="button"
            className="logout-desktop-btn"
            onClick={onClickLogout}
          >
            Logout
          </button>
        </div>
      </div>

      <div className="nav-menu-mobile">
        <ul className="nav-menu-list-mobile">
          <li className="nav-menu-item-mobile">
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>

          <li className="nav-menu-item-mobile">
            <Link to="/products" className="nav-link">
              Shop
            </Link>
          </li>

          <li className="nav-menu-item-mobile">
            <Link to="/cart" className="nav-link">
              Cart {renderCartItemsCount()}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default withRouter(Header)
