import React from 'react';
import { useState } from 'react';


export default function Controls() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit =(e)=> {
    e.preventDefault();
    console.log("Name is:", name);
    console.log("Email is:", email);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          placeholder="Enter Name"
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <label>Email:</label>
        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <button type="submit">Save</button>
      </form>
    </div>
  );
}
