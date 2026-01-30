import React, { Component , PureComponent} from 'react'
import RegComp from './RegComp'
import PureComp from './PureComp'
import MemoComp from './MemoComp'

class ParentComp extends PureComponent {
    constructor(props) {
      super(props)
    
      this.state = {
         name : 'Tanya'
      }
    }
    componentDidMount(){
        setInterval(()=>{
            this.setState({     //calls set state every 2secs resulting in rendering of the component
                name :'Tanya'
            })
        },2000)

    }
    
  render() {
    console.log("***********Parent Comp render************************")
    return (
      <div>
        Parent Component
        <MemoComp name = {this.state.name}/>
        {/* <RegComp name = {this.state.name}></RegComp>
        <PureComp name = {this.state.name}></PureComp> */}

      </div>
    )
  }
}

export default ParentComp
