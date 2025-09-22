import React, { useReducer } from 'react'
import {usereducer} from 'react';

export default function ReduceComp() {
    
    const reducer=(state,action)=>{
    if (action.type==="Increment") {
        return state+1;
    }else{
        return state-1
    }
       
    }
    const [count,dispatch] =useReducer(reducer,0)
  return (
    <div>
      <h1>Number:{count}</h1>
      <button onClick={()=> dispatch({type:"Increment"})}>+</button>
      <button onClick={()=> dispatch({type:"Increment"})}>-</button>

    </div>
  )
}
