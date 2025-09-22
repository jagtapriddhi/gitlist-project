import React,{useRef} from 'react';

export default function Uncontroll() {

  const name = useRef();
  const email =useRef();
  
const handleSubmit = useref();
e.preventDefault();
console.log("From submitted..."); 
console.log("Name =",name.current.value);
console.log("Email =",email.current.value);
}
  return (
    <div>
     <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" placeholder="Enter Name" ref={Name} /><br/><br/>

        <label>Email:</label>
        <input type="text" placeholder="Enter Email" ref={Email} /><br/><br/>

        <button type='submit'>Save</button>

     </form>
    </div>
  ) 

