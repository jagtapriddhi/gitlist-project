import React, { createContext } from 'react';
import Child from './Child';

export const MyContext = createContext(); // creating context

export default function Parents() {
  const name = "Riddhi";

  return (
    <div>
      <h1>Parents Component</h1>
      <MyContext.Provider value={name}>
        <Child />
      </MyContext.Provider>
    </div>
  );
}
