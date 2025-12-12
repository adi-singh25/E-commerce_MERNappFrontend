// import React ,{useContext} from 'react'
// import './css/ShopCategory.css';
// import {ShopContext } from '../Context/ShopContext';
// import  dropdown_icon from '../Components/Assets/dropdown_icon.png'
// import  Item from '../Components/Item/Item'
// const ShopCategory = (props) => {
//   const {all_product}= useContext(ShopContext);
//   return (
//     <div className='shop-Category'>

//       <img  className="shopCategory-banner"src={props.banner} alt=""/> 
//       <div className="shopCategory-indexSort">
//         <p>
//           <span>showing 1-12</span> out of 36 products
//         </p>
//         <div className="shopCategory-sort">
//           Sort by <img src={dropdown_icon}  alt=""/>
//          </div>
//       </div>
//       <div className="shopCategory-products">
//         {all_product.map((item,i)=>{
//           if(props.category===item.category) {
//           return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
                
//           }
//           else{
//             return null;
//           }
//         })}
//       </div>
//       <div className="shopCategory-loadmore">
//       Explore More 
//       </div>
      
//     </div>
//   )
// }

// export default ShopCategory


import React, { useContext } from "react";
import "./css/ShopCategory.css";
import { ShopContext } from "../Context/ShopContext";
import dropdown_icon from "../Components/Assets/dropdown_icon.png";
import Item from "../Components/Item/Item";

const ShopCategory = ({ banner, category }) => {
  const { all_product } = useContext(ShopContext);

  return (
    <div className="shop-category">

      {/* Category Banner */}
      <img className="shop-category-banner" src={banner} alt="Category Banner" />

      {/* Index + Sort */}
      <div className="shop-category-index-sort">
        <p><span>Showing 1-12</span> out of 36 products</p>

        <div className="shop-category-sort">
          Sort by 
          <img src={dropdown_icon} alt="Sort" />
        </div>
      </div>

      {/* Product Grid */}
      <div className="shop-category-products">
        {all_product.map((item, i) =>
          category === item.category ? (
            <Item
              key={i}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ) : null
        )}
      </div>

      {/* Load More */}
      <div className="shop-category-loadmore">
        Explore More
      </div>

    </div>
  );
};

export default ShopCategory;

