import React from 'react'

const withCounter = (WrappedComponent,incrementNumber) =>{
    class withCounter extends React.Component{
        constructor(props) {
        super(props)
        
        this.state = {
            count : 0
        }
        }
        incrementCount = () =>{
            this.setState(prevState =>{
                return {count : prevState.count + incrementNumber}
            })
        }
        render(){
            const {count} = this.state
            const incrementCount = this.incrementCount
            return <WrappedComponent count={count} incrementCount={incrementCount} { ...this.props} />
        }
    }
    return withCounter
}

export default withCounter