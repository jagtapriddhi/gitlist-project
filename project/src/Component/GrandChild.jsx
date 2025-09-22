import React, { useContext } from 'react';
import { MyContext } from './Parents';

export default function GrandChild() {
  const name = useContext(MyContext); // directly "Riddhi"

  return (
    <div>
      <h1>User Details</h1>
      <p>My name is {name}</p>
    </div>
  );
}
