import {Component} from 'react'
import {Redirect, Route} from 'react-router-dom'

import {getCurrentUser} from '../../services/api'

class ProtectedRoute extends Component {
  state = {
    isLoading: true,
    isAuthenticated: false,
  }

  componentDidMount() {
    this.checkAuthentication()
  }

  checkAuthentication = async () => {
    try {
      await getCurrentUser()

      this.setState({
        isAuthenticated: true,
        isLoading: false,
      })
    } catch (error) {
      this.setState({
        isAuthenticated: false,
        isLoading: false,
      })
    }
  }

  render() {
    const {component: RouteComponent, ...routeProps} = this.props
    const {isLoading, isAuthenticated} = this.state

    return (
      <Route
        {...routeProps}
        render={props => {
          if (isLoading) {
            return <div className="auth-loading">Checking your login...</div>
          }

          if (!isAuthenticated) {
            return (
              <Redirect
                to={{
                  pathname: '/login',
                  state: {from: props.location},
                }}
              />
            )
          }

          return <RouteComponent {...props} />
        }}
      />
    )
  }
}

export default ProtectedRoute
