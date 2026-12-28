import {Component} from 'react'
import {Link, Redirect} from 'react-router-dom'

import {signupUser} from '../../services/api'

import './index.css'

class SignupForm extends Component {
  state = {
    username: '',
    password: '',
    confirmPassword: '',
    errorMsg: '',
    isLoading: false,
    isRegistered: false,
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onChangeConfirmPassword = event => {
    this.setState({confirmPassword: event.target.value})
  }

  onSubmitForm = async event => {
    event.preventDefault()

    const {username, password, confirmPassword} = this.state

    if (password !== confirmPassword) {
      this.setState({errorMsg: 'Passwords do not match'})
      return
    }

    this.setState({isLoading: true, errorMsg: ''})

    try {
      await signupUser({username, password})

      this.setState({
        isRegistered: true,
        isLoading: false,
      })
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.errors?.[0] ||
        'Unable to create your account'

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
      confirmPassword,
      errorMsg,
      isLoading,
      isRegistered,
    } = this.state

    if (isRegistered) {
      return <Redirect to="/login" />
    }

    return (
      <div className="aliya-auth-page">
        <div className="aliya-auth-image">
          <div className="aliya-brand-message">
            <h1>Natures Beauty, Your Ritual.</h1>
            <p>
              Discover a thoughtful collection of herbal products for your
              everyday care.
            </p>
          </div>
        </div>

        <div className="aliya-auth-content">
          <div className="aliya-auth-card">
            <img
              src="/images/aliya-logo.jpg"
              alt="Aliya Herbals logo"
              className="aliya-auth-logo"
            />

            <p className="aliya-overline">WELCOME TO ALIYA</p>

            <h2>Create Your Account</h2>

            <p className="aliya-auth-description">
              Join us and discover your collection.
            </p>

            <form onSubmit={this.onSubmitForm}>
              <div className="aliya-form-group">
                <label htmlFor="username">Username</label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={this.onChangeUsername}
                  placeholder="Enter your username"
                  autoComplete="username"
                  required
                  minLength="3"
                  maxLength="20"
                />
              </div>

              <div className="aliya-form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={this.onChangePassword}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  minLength="8"
                  maxLength="72"
                  required
                />
              </div>

              <div className="aliya-form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={this.onChangeConfirmPassword}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  required
                />
              </div>

              {errorMsg && <p className="aliya-error-message">{errorMsg}</p>}

              <button
                type="submit"
                className="aliya-auth-button"
                disabled={isLoading}
              >
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>

            <p className="aliya-auth-switch">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>

            <p className="aliya-auth-footer">
              ALIYA HERBALS · A TOUCH OF NATURE
            </p>
          </div>
        </div>
      </div>
    )
  }
}

export default SignupForm
