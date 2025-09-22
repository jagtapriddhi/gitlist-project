import React,{useEffect, useState} from 'react'

export default function Counter() {
    const [count, setCount] = useState(0);
    useEffect(()=>{
      document.title='count is ${count}'
      console.log("count",count)
    },[count])
    
    
  return (
    <div>
        <h1>Count is: {count} </h1>
        <button onClick={()=> setCount(count+1)}>+</button>
        <button onClick={()=> setCount(count-1)}>-</button>
        <button onClick={()=> setCount(0)}>Reset</button>


    </div>
  )
}
