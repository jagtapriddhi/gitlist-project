import React from 'react'
import './Card.css'

export default function Card(props) {
    const profile=props.profile
  
     
      

        return(
        
               
                <div className="Profile-details">
                <img src={profile.avatar_url} alt={profile.login}/>
                    <div className='Profile-data'>
                        <h3>Username:{profile.login}</h3>
                        <h3>Id: {profile.id}</h3>
                        
                        <a href={profile.html_url}target="_blank">See Deatils</a>
                    </div>
                 </div>
           
        )
    }
