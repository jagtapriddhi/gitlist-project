import React, { Component } from 'react'

export default class Class_counter extends Component {
    constructor(props){
        super(props);
        this.state={count:0}    //refer to current class counter    
        
    }
   
  render() {
    return (
      <div>
        <h1>Count is: {this.state.count}</h1>
        <button onClick={()=>{this.setState({count:this.state.count+1})}}>+</button>
        <button onClick={()=>{this.setState({count:this.state.count-1})}}>-</button>
        <button onClick={()=>{this.setState({count:0})}}>Reset</button>
      </div>
    )
  }
}
