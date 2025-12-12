// import React, { useEffect } from 'react'
// import './NewCollections.css'
// // import new_collections from '../Assets/new_collections'
// import Item from '../Item/Item'
// import { useState } from 'react'

// const NewCollections = () => {

//   const [new_collection,setNew_collection]=useState([]);



//   useEffect(()=>{
//     fetch('http://localhost:4000/newcollections')
//     .then((response)=>response.json())
//     .then((data)=>setNew_collection(data));
//   },[])
//   return (
//     <div  className='new-collections'>
//         <h1>NEW COLLECTIONS</h1>
//         <hr/>
//         <div className="collections">
//             {new_collection.map((item,i)=>{
//                return  <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
                
//             })}
        

//         </div>
      
//     </div>
//   )
// }

// export default NewCollections


import React, { useEffect, useState } from 'react';
import './NewCollections.css';
import Item from '../Item/Item';

const NewCollections = () => {
  const [newCollection, setNewCollection] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const BASE_URL = "https://e-commerce-mernappbackend-3.onrender.com";

  useEffect(() => {
    async function fetchCollections() {
      try {
        const response = await fetch(`${BASE_URL}/newcollections`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setNewCollection(data);
      } catch (err) {
        setError('Failed to load collections. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchCollections();
  }, []);

  if (loading) {
    return (
      <div className="new-collections" aria-busy="true" aria-live="polite">
        <h1>NEW COLLECTIONS</h1>
        <hr />
        <p>Loading collections...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="new-collections" role="alert">
        <h1>NEW COLLECTIONS</h1>
        <hr />
        <p>{error}</p>
      </div>
    );
  }

  return (
    <section className="new-collections" aria-label="New Collections Section">
      <h1>NEW COLLECTIONS</h1>
      <hr />
      <div className="collections">
        {newCollection.length > 0 ? (
          newCollection.map(item => (
            <Item
              key={item.id}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))
        ) : (
          <p>No collections found.</p>
        )}
      </div>
    </section>
  );
};

export default NewCollections;
