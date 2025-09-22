import { useState } from 'react';
import axios from 'axios'; 
import './App.css';
import Card from './Card.jsx';
import SearchForm from './SearchForm.jsx';
import CardList from './CardList.jsx';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchUserData = async (username) => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`https://api.github.com/users/${username}`);
      console.log(response.data);
      setUser(response.data);
    } catch (error) {
      setError('USER NOT FOUND');
 
      setUser(null);
    }
    setLoading(false)
  }

  return (
    <>
      <SearchForm onSearch={fetchUserData} />
      { user && <Card profile={user} />}
      {
         !user && <CardList/>
      }
    
    </> 
  )
} 
    export default App  
  