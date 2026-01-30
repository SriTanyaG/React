import React, { Component } from 'react'

class ErrorBoundary extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         hasError : false
      }
    }
    
    static getDerivedStateFromError(error){   //to render fallbackUI
        return{
            hasError : true   
        }
    }
    componentDidCatch(error,info){  //To log the message
        console.log(error)
    }
  render() {
    if (this.state.hasError){
        return <h1>Something went wrong</h1>
    }
    return this.props.children
  }
}

export default ErrorBoundary
