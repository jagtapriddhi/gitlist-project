import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import About from './components/About'
import Project from './components/Project'
import Navbars from './components/Navbars'

function App() {
  return (
    <BrowserRouter>
      <h1>Portfolio</h1>
      <Navbars />

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/project" element={<Project />} />
        <Route path="/navbars" element={<Navbars />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

