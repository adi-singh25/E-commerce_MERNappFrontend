import React from 'react'
// import './Item.css'
// import {Link} from 'react-router-dom'


// const Item = (props) => {
//   return (
//     <div className='item'>
//        <Link to={`/product/${props.id}`}> <img  onclick={window.scrollTo(0,0)}src={props.image} alt=""/></Link>
//         <p>{props.name}</p>
//         <div className="item-prices">
//             <div className="item-price-new">
//                 {props.new_price}
//             </div>
//             <div className="item-price-old">
//                 {props.old_price}
//             </div>
//         </div>
      
//     </div>
//   )
// }

// export default Item


import './Item.css';
import { Link } from 'react-router-dom';

const Item = ({ id, name, image, new_price, old_price }) => {
  return (
    <div className="item" tabIndex={0} aria-label={`Product: ${name}, Price: ${new_price}`}>
      <Link
        to={`/product/${id}`}
        onClick={() => window.scrollTo(0, 0)}
        className="item-image-link"
      >
        <img src={image} alt={name} loading="lazy" />
      </Link>

      <p className="item-name">{name}</p>

      <div className="item-prices">
        <span className="item-price-new">₹{new_price}</span>
        {old_price && old_price !== new_price && (
          <span className="item-price-old">₹{old_price}</span>
        )}
      </div>
    </div>
  );
};

export default Item;
