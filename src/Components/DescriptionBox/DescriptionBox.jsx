
// import './DescriptionBox.css'

// const DescriptionBox = () => {
//   return (
//     <div className='descriptionbox'>
//         <div className="descriptionbox-navigator">
//             <div className="descriptionbox-nav-box">Description</div>
//             <div className="descriptionbox-nav-box fade">Review(122)</div>

//         </div>
//         <div className="descriptionbox-description">
//             <p>An e-commerce  Website is an online platform that facilitate
//             Welcome to [ e-commerce  Website], your ultimate destination for diverse and stylish clothing for all genders. From chic dresses and tailored suits to comfortable casual wear and versatile unisex pieces, our collection has something for everyone. Explore the latest trends and timeless classics, all crafted with quality and affordability in mind. Whether shopping for yourself or the entire family, enjoy a seamless experience with easy navigation and detailed product information. Discover fashion without limits and elevate your wardrobe with [ e-commerce  Website] today!
//             </p>
//         </div>
      
//     </div>
//   )
// }

// export default DescriptionBox


import React, { useState } from 'react';
import './DescriptionBox.css';

const DescriptionBox = () => {
  const [activeTab, setActiveTab] = useState('description');

  return (
    <div className="descriptionbox">
      <nav className="descriptionbox-navigator" role="tablist" aria-label="Product details navigation">
        <button
          className={`descriptionbox-nav-box ${activeTab === 'description' ? 'active' : ''}`}
          role="tab"
          aria-selected={activeTab === 'description'}
          onClick={() => setActiveTab('description')}
          tabIndex={activeTab === 'description' ? 0 : -1}
        >
          Description
        </button>
        <button
          className={`descriptionbox-nav-box ${activeTab === 'review' ? 'active' : ''}`}
          role="tab"
          aria-selected={activeTab === 'review'}
          onClick={() => setActiveTab('review')}
          tabIndex={activeTab === 'review' ? 0 : -1}
        >
          Reviews (122)
        </button>
      </nav>

      <section className="descriptionbox-content" role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
        {activeTab === 'description' && (
          <p>
            An e-commerce website is an online platform that facilitates seamless shopping experiences. Welcome to <strong>[e-commerce Website]</strong>, your ultimate destination for diverse and stylish clothing for all genders. From chic dresses and tailored suits to comfortable casual wear and versatile unisex pieces, our collection has something for everyone. Explore the latest trends and timeless classics, all crafted with quality and affordability in mind. Whether shopping for yourself or the entire family, enjoy a smooth, easy-to-navigate experience with detailed product information. Discover fashion without limits and elevate your wardrobe with <strong>[e-commerce Website]</strong> today!
          </p>
        )}

        {activeTab === 'review' && (
          <p>Customer reviews are coming soon. Stay tuned!</p>
        )}
      </section>
    </div>
  );
};

export default DescriptionBox;

