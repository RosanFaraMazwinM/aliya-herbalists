import {Component} from 'react'
import {Link, Redirect} from 'react-router-dom'

import {loginUser, getCurrentUser} from '../../services/api'

import './index.css'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    errorMsg: '',
    isLoading: false,
    isAuthenticated: false,
    isCheckingAuth: true,
    showPassword: false,
  }

  componentDidMount() {
    this.checkAuthentication()
  }

  checkAuthentication = async () => {
    try {
      await getCurrentUser()
      this.setState({
        isAuthenticated: true,
        isCheckingAuth: false,
      })
    } catch (error) {
      this.setState({isCheckingAuth: false})
    }
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  togglePassword = () => {
    this.setState(prevState => ({
      showPassword: !prevState.showPassword,
    }))
  }

  submitForm = async event => {
    event.preventDefault()

    const {username, password} = this.state

    this.setState({isLoading: true, errorMsg: ''})

    try {
      await loginUser({username, password})

      this.setState({isAuthenticated: true, isLoading: false})
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.errors?.[0] ||
        'Invalid username or password. Please try again.'

      this.setState({
        errorMsg: message,
        isLoading: false,
      })
    }
  }

  render() {
    const {
      username,
      password,
      errorMsg,
      isLoading,
      isAuthenticated,
      isCheckingAuth,
      showPassword,
    } = this.state

    if (isAuthenticated) {
      return <Redirect to="/" />
    }

    if (isCheckingAuth) {
      return (
        <div className="aliya-login-loading">Welcome to Aliya Herbals...</div>
      )
    }

    return (
      <div className="aliya-login-page">
        <section className="aliya-login-brand">
          <div className="aliya-login-brand-content">
            <span className="aliya-login-tagline">NATURE INSPIRED CARE</span>
            <h1>Beauty rooted in nature.</h1>
            <p>
              Discover the beauty of natural care with Aliya Herbals. A
              thoughtful collection for your everyday wellness and beauty
              rituals.
            </p>
            <div className="aliya-login-decoration">
              <span>PURE</span>
              <span>•</span>
              <span>NATURAL</span>
              <span>•</span>
              <span>THOUGHTFUL</span>
            </div>
          </div>
        </section>

        <section className="aliya-login-content">
          <div className="aliya-login-card">
            <img
              src="/images/aliya-logo.jpg"
              alt="Aliya Herbals"
              className="aliya-login-logo"
            />

            <p className="aliya-login-overline">WELCOME BACK</p>
            <h2>Sign in to your account</h2>
            <p className="aliya-login-description">
              Continue your natural care journey with us.
            </p>

            <form onSubmit={this.submitForm}>
              <div className="aliya-login-field">
                <label htmlFor="login-username">USERNAME</label>
                <input
                  id="login-username"
                  type="text"
                  value={username}
                  onChange={this.onChangeUsername}
                  placeholder="Enter your username"
                  autoComplete="username"
                  required
                />
              </div>

              <div className="aliya-login-field">
                <label htmlFor="login-password">PASSWORD</label>
                <div className="aliya-password-wrapper">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={this.onChangePassword}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    className="aliya-password-toggle"
                    onClick={this.togglePassword}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {errorMsg && <p className="aliya-login-error">{errorMsg}</p>}

              <button
                type="submit"
                className="aliya-login-button"
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <p className="aliya-login-switch">
              New to Aliya Herbals? <Link to="/signup">Create an account</Link>
            </p>

            <p className="aliya-login-footer">
              ALIYA HERBALS · A TOUCH OF NATURE
            </p>
          </div>
        </section>
      </div>
    )
  }
}

export default LoginForm
