import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Controls from './controls'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1>user form</h1>
     <Controls />
    </>
  )
}

export default App
