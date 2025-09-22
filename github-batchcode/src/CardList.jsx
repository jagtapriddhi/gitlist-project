import React from 'react'
import {useState} from 'react';
import { useEffect } from 'react';
import axios from 'axios';

export default function CardList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() =>{
        axios.get('https://api.github.com/users')
        .then((response) => {

            setUsers(response.data);
            setLoading(false);
        });

    }, []);
     //console.log(users);
    
  return (
    <>
      {users.map((profile,index)=>
      <div className="Profile-details" key={profile.id}>
        <img src={profile.avatar_url} alt={profile.login} />
        <div className="Profile-data">
            <h3>Username:{profile.login}</h3>
            <h3>Id:{profile.id}</h3>
            <a href={profile.html_url} target='_blank'>See details</a>
        </div>
      </div>)}
    </>
  )
}
