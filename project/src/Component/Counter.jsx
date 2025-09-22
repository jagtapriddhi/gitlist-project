import React from 'react'
import { useState,useMemo } from 'react';
export default function Counter() {

    const [count,SetCount] = useState(0);
    const square=useMemo(()=>{
         console.log("calculating...");
         return count**2;

},[count])
  
  return (
    <div>
        <h1>Count is {count}</h1>
      <button onClick={()=>SetCount(count+1)}></button>
      <h2>square is {square}</h2>
    </div>
  )

}