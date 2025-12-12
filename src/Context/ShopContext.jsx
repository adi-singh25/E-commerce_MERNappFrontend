// import React, { createContext, useState, useEffect } from "react";

// export const ShopContext = createContext(null);

// const getDefaultCart = () => {
//     let cart = {};
//     for (let index = 0; index < 300 + 1; index++) {
//         cart[index] = 0;
//     }
//     return cart;
// };

// const ShopContextProvider = (props) => {
//     const [all_product, setAll_product] = useState([]);
//     const [cartItems, setCartItems] = useState(getDefaultCart());

//     useEffect(() => {
//         fetch('http://localhost:4000/allproducts')
//             .then((response) => response.json())
//             .then((data) => setAll_product(data))
//             .catch((error) => console.error("Error fetching all products:", error));

//         if (localStorage.getItem('auth-token')) {
//             fetch('http://localhost:4000/getcart', {
//                 method: 'POST',
//                 headers: {
//                     'auth-token': localStorage.getItem('auth-token'),
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({}), // Send an empty object
//             })
//                 .then((response) => response.json())
//                 .then((data) => setCartItems(data))
//                 .catch((error) => console.error("Error fetching cart:", error));
//         }
//     }, []);

//     const addToCart = (itemId) => {
//         setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
//         if (localStorage.getItem('auth-token')) {
//             fetch('http://localhost:4000/addtocart', {
//                 method: 'POST',
//                 headers: {
//                     'auth-token': localStorage.getItem('auth-token'),
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({ "itemId": itemId }),
//             })
//                 .then((response) => response.json())
//                 .then((data) => console.log(data))
//                 .catch((error) => console.error("Error adding to cart:", error));
//         }
//     };

//     const removeFromCart = (itemId) => {
//         setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
//         if (localStorage.getItem('auth-token')) {
//             fetch('http://localhost:4000/removefromcart', {
//                 method: 'POST',
//                 headers: {
//                     'auth-token': localStorage.getItem('auth-token'),
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({ "itemId": itemId }),
//             })
//                 .then((response) => response.json())
//                 .then((data) => console.log(data))
//                 .catch((error) => console.error("Error removing from cart:", error));
//         }
//     };

//     const getTotalCartAmount = () => {
//         let totalAmount = 0;
//         for (const item in cartItems) {
//             if (cartItems[item] > 0) {
//                 let itemInfo = all_product.find((product) => product.id === Number(item));
//                 totalAmount += itemInfo.new_price * cartItems[item];
//             }
//         }
//         return totalAmount;
//     };

//     const getTotalCartItems = () => {
//         let totalItem = 0;
//         for (const item in cartItems) {
//             if (cartItems[item] > 0) {
//                 totalItem += cartItems[item];
//             }
//         }
//         return totalItem;
//     };

//     const contextValue = { getTotalCartItems, getTotalCartAmount, all_product, cartItems, addToCart, removeFromCart };
    
//     return (
//         <ShopContext.Provider value={contextValue}>
//             {props.children}
//         </ShopContext.Provider>
//     );
// };

// export default ShopContextProvider;




/*


import React, { createContext, useState, useEffect } from "react";

export const ShopContext = createContext(null);

const getDefaultCart = () => {
    let cart = {};
    for (let index = 0; index < 300 + 1; index++) {
        cart[index] = 0;
    }
    return cart;
};

const ShopContextProvider = (props) => {
    const [all_product, setAll_product] = useState([]);
    const [cartItems, setCartItems] = useState(getDefaultCart());

    // ========================
    // Load all products + cart
    // ========================
    useEffect(() => {
        fetch("http://localhost:4000/allproducts")
            .then((res) => res.json())
            .then((data) => setAll_product(data))
            .catch((err) => console.error("Error fetching products:", err));

        const userId = localStorage.getItem("user-id");

        if (userId) {
            fetch(`http://localhost:4000/getcart/${userId}`)
                .then((res) => res.json())
                .then((cartArray) => {
                    let cartObj = getDefaultCart();
                    cartArray.forEach((product) => {
                        cartObj[product.id] = (cartObj[product.id] || 0) + 1;
                    });
                    setCartItems(cartObj);
                })
                .catch((err) => console.error("Error fetching cart:", err));
        }
    }, []);

    // ==========================
    // Add to cart
    // ==========================
    const addToCart = async (itemId) => {
        setCartItems((prev) => ({
            ...prev,
            [itemId]: prev[itemId] + 1,
        }));

        const userId = localStorage.getItem("user-id");
        if (!userId) return;

        try {
            await fetch("http://localhost:4000/addtocart", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userId, productId: itemId }),
            });
        } catch (error) {
            console.error("Error adding to cart:", error);
        }
    };

    // ==========================
    // Remove from cart
    // ==========================
    const removeFromCart = async (itemId) => {
        setCartItems((prev) => ({
            ...prev,
            [itemId]: prev[itemId] - 1,
        }));

        const userId = localStorage.getItem("user-id");
        if (!userId) return;

        try {
            await fetch("http://localhost:4000/removefromcart", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userId, productId: itemId }),
            });
        } catch (error) {
            console.error("Error removing from cart:", error);
        }
    };

    // ==========================
    // Cart totals
    // ==========================
    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                let itemInfo = all_product.find(
                    (product) => product.id === Number(item)
                );
                if (itemInfo) {
                    totalAmount += itemInfo.new_price * cartItems[item];
                }
            }
        }
        return totalAmount;
    };

    const getTotalCartItems = () => {
        let totalItem = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                totalItem += cartItems[item];
            }
        }
        return totalItem;
    };

    // Expose to all components
    const contextValue = {
        all_product,
        cartItems,
        addToCart,
        removeFromCart,
        getTotalCartItems,
        getTotalCartAmount,
    };

    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;

*/




// 
// 






// ShopContext.jsx
/*
import React, { createContext, useState, useEffect } from "react";

export const ShopContext = createContext(null);

const getDefaultCart = () => {
  const cart = {};
  for (let i = 0; i <= 300; i++) cart[i] = 0;
  return cart;
};

const ShopContextProvider = (props) => {
  const [all_product, setAll_product] = useState([]);
  const [cartItems, setCartItems] = useState(getDefaultCart());

  useEffect(() => {
    // load products
    fetch("http://localhost:4000/allproducts")
      .then((r) => r.json())
      .then((data) => setAll_product(data))
      .catch((err) => console.error("Error fetching products:", err));

    // load cart if logged in
    const userId = localStorage.getItem("user-id");
    if (userId) {
      fetch(`http://localhost:4000/getcart/${userId}`)
        .then((r) => r.json())
        .then((cartArray) => {
          const cartObj = getDefaultCart();
          cartArray.forEach((entry) => {
            const pid = entry.product.id;
            cartObj[pid] = (cartObj[pid] || 0) + (entry.qty || 0);
          });
          setCartItems(cartObj);
          // persist locally
          localStorage.setItem("cartItems", JSON.stringify(cartObj));
        })
        .catch((err) => console.error("Error fetching cart:", err));
    } else {
      // try restore from localStorage (guest)
      const saved = localStorage.getItem("cartItems");
      if (saved) setCartItems(JSON.parse(saved));
    }
  }, []);

  // helper to persist local and backend
  const persistLocal = (newCart) => {
    setCartItems(newCart);
    localStorage.setItem("cartItems", JSON.stringify(newCart));
  };

  const addToCart = async (itemId) => {
    const newCart = { ...cartItems, [itemId]: (cartItems[itemId] || 0) + 1 };
    persistLocal(newCart);

    const userId = localStorage.getItem("user-id");
    if (!userId) return;

    try {
      await fetch("http://localhost:4000/addtocart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, productId: itemId }),
      });
    } catch (err) {
      console.error("Error adding to cart:", err);
    }
  };

  const removeFromCart = async (itemId) => {
    const newCart = { ...cartItems, [itemId]: Math.max((cartItems[itemId] || 0) - 1, 0) };
    persistLocal(newCart);

    const userId = localStorage.getItem("user-id");
    if (!userId) return;

    try {
      await fetch("http://localhost:4000/removefromcart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, productId: itemId }),
      });
    } catch (err) {
      console.error("Error removing from cart:", err);
    }
  };

  const getTotalCartAmount = () => {
    let total = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const product = all_product.find((p) => p.id === Number(item));
        if (product) total += product.new_price * cartItems[item];
      }
    }
    return total;
  };

  const getTotalCartItems = () => {
    let tot = 0;
    for (const item in cartItems) if (cartItems[item] > 0) tot += cartItems[item];
    return tot;
  };

  const logout = () => {
    // clear frontend state only (preserve server-side cart)
    localStorage.removeItem("auth-token");
    localStorage.removeItem("user-id");
    localStorage.removeItem("cartItems");
    setCartItems(getDefaultCart());
    window.location.replace("/login");
  };

  const contextValue = {
    all_product,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartItems,
    getTotalCartAmount,
    logout,
  };

  return <ShopContext.Provider value={contextValue}>{props.children}</ShopContext.Provider>;
};

export default ShopContextProvider;


*/

// ==============================================================================




// import React, { createContext, useState, useEffect } from "react";

// export const ShopContext = createContext(null);

// // Return empty object — only store products user adds
// const getDefaultCart = () => {
//   return {};
// };

// const ShopContextProvider = (props) => {
//   const [all_product, setAll_product] = useState([]);
//   const [cartItems, setCartItems] = useState(getDefaultCart());


//   useEffect(() => {

//   // ------------------ LOAD ALL PRODUCTS ------------------
//   fetch("http://localhost:4000/allproducts")
//     .then((r) => r.json())
//     .then((data) => setAll_product(data))
//     .catch((err) => console.error("Error fetching products:", err));

//   // ------------------ LOAD CART DATA ------------------
//   const userId = localStorage.getItem("user-id");

//   if (userId) {
//     // Logged-in user → fetch from backend
//     fetch("http://localhost:4000/getcart", {
//       headers: { "auth-token": userId },
//     })
//       .then((r) => r.json())
//       .then((data) => {
//         const backendCart = data.cartData || {};
//         const cartObj = {};

//         Object.entries(backendCart).forEach(([productId, qty]) => {
//           cartObj[productId] = qty;
//         });

//         setCartItems(cartObj);
//         localStorage.setItem("cartItems", JSON.stringify(cartObj));
//       })
//       .catch((err) => console.error("Error fetching cart:", err));
//   } else {
//     // Guest user → read from localStorage
//     const saved = localStorage.getItem("cartItems");
//     if (saved) {
//       try {
//         setCartItems(JSON.parse(saved));
//       } catch {
//         setCartItems(getDefaultCart());
//       }
//     } else {
//       setCartItems(getDefaultCart());
//     }
//   }

// }, []); // <-- do NOT close before this



// // Helper to update state and localStorage together
// const persistLocal = (newCart) => {
//   setCartItems(newCart);
//   localStorage.setItem("cartItems", JSON.stringify(newCart));
// };

// const addToCart = async (itemId) => {
//     const newCart = { ...cartItems, [itemId]: (cartItems[itemId] || 0) + 1 };
//     persistLocal(newCart);

//     const userId = localStorage.getItem("user-id");
//     if (!userId) return; // guest mode, don't sync with backend

//     try {
//       await fetch("http://localhost:4000/addtocart", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "auth-token": userId, // send userId in header
//         },
//         body: JSON.stringify({ productId: itemId }), // only productId in body
//       });
//     } catch (err) {
//       console.error("Error adding to cart:", err);
//     }
//   };

//   const removeFromCart = async (itemId) => {
//     const newCart = { ...cartItems };
//     if (newCart[itemId] > 1) {
//       newCart[itemId] = newCart[itemId] - 1;
//     } else {
//       delete newCart[itemId]; // Remove product if quantity drops to zero
//     }
//     persistLocal(newCart);

//     const userId = localStorage.getItem("user-id");
//     if (!userId) return; // guest mode

//     try {
//       await fetch("http://localhost:4000/removefromcart", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "auth-token": userId, // send userId in header
//         },
//         body: JSON.stringify({ productId: itemId }), // only productId in body
//       });
//     } catch (err) {
//       console.error("Error removing from cart:", err);
//     }
//   };

//   const getTotalCartAmount = () => {
//     let total = 0;
//     for (const item in cartItems) {
//       if (cartItems[item] > 0) {
//         const product = all_product.find((p) => p.id === Number(item));
//         if (product) total += product.new_price * cartItems[item];
//       }
//     }
//     return total;
//   };

//   const getTotalCartItems = () => {
//     let total = 0;
//     for (const item in cartItems) {
//       if (cartItems[item] > 0) total += cartItems[item];
//     }
//     return total;
//   };

//   const logout = () => {
//     localStorage.removeItem("auth-token");
//     localStorage.removeItem("user-id");
//     localStorage.removeItem("cartItems");
//     setCartItems(getDefaultCart());
//     window.location.replace("/login");
//   };

//   const contextValue = {
//     all_product,
//     cartItems,
//     addToCart,
//     removeFromCart,
//     getTotalCartItems,
//     getTotalCartAmount,
//     logout,
//   };

//   return <ShopContext.Provider value={contextValue}>{props.children}</ShopContext.Provider>;
// };

// export default ShopContextProvider;




/*



import React, { createContext, useState, useEffect } from "react";

export const ShopContext = createContext(null);

const getDefaultCart = () => {
    let cart = {};
    return cart; // dynamic, only store what user actually adds
};

const ShopContextProvider = (props) => {
    const [all_product, setAll_product] = useState([]);
    const [cartItems, setCartItems] = useState(getDefaultCart());

    // =====================================================
    // Load all products & user cart on first page load
    // =====================================================
    useEffect(() => {
        // Load all products
        fetch("http://localhost:4000/allproducts")
            .then((res) => res.json())
            .then((data) => setAll_product(data))
            .catch((err) => console.error("Error fetching products:", err));

        const userId = localStorage.getItem("user-id");
        if (userId) {
            fetch(`http://localhost:4000/getcart/${userId}`)
                .then((res) => res.json())
                .then((cartArray) => {
                    let cartObj = {};

                    cartArray.forEach((product) => {
                        cartObj[product.id] = (cartObj[product.id] || 0) + 1;
                    });

                    setCartItems(cartObj);
                })
                .catch((err) => console.error("Error fetching cart:", err));
        }
    }, []);

    // =====================================================
    // ADD TO CART
    // =====================================================
    const addToCart = async (itemId) => {
        const userId = localStorage.getItem("user-id");
        if (!userId) return;

        setCartItems((prev) => ({
            ...prev,
            [itemId]: prev[itemId] ? prev[itemId] + 1 : 1,
        }));

        try {
            await fetch("http://localhost:4000/addtocart", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userId, productId: itemId }),
            });
        } catch (err) {
            console.error("Error adding to cart:", err);
        }
    };

    // =====================================================
    // REMOVE FROM CART
    // =====================================================
    const removeFromCart = async (itemId) => {
        const userId = localStorage.getItem("user-id");
        if (!userId) return;

        setCartItems((prev) => {
            const updated = { ...prev };
            if (updated[itemId] > 1) updated[itemId]--;
            else delete updated[itemId];
            return updated;
        });

        try {
            await fetch("http://localhost:4000/removefromcart", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userId, productId: itemId }),
            });
        } catch (err) {
            console.error("Error removing from cart:", err);
        }
    };

    // =====================================================
    // CART TOTAL PRICE
    // =====================================================
    const getTotalCartAmount = () => {
        let totalAmount = 0;

        for (const itemId in cartItems) {
            const qty = cartItems[itemId];
            const itemInfo = all_product.find(
                (p) => p.id === Number(itemId)
            );

            if (itemInfo) {
                totalAmount += qty * itemInfo.new_price;
            }
        }

        return totalAmount;
    };

    // =====================================================
    // TOTAL ITEMS COUNT
    // =====================================================
    const getTotalCartItems = () => {
        let total = 0;
        for (const itemId in cartItems) {
            total += cartItems[itemId];
        }
        return total;
    };

    // Context value
    const contextValue = {
        all_product,
        cartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        getTotalCartItems,
    };

    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;

*/


// 



// ----------------------------------------------


import React, { createContext, useState, useEffect } from "react";

export const ShopContext = createContext(null);

const BASE_URL = "https://e-commerce-mernappbackend-3.onrender.com";

// Return empty object — only store products user adds
const getDefaultCart = () => {
return {};
};

const ShopContextProvider = (props) => {
const [all_product, setAll_product] = useState([]);
const [cartItems, setCartItems] = useState(getDefaultCart());

useEffect(() => {
// ------------------ LOAD ALL PRODUCTS ------------------
fetch(BASE_URL + "/allproducts")
.then((r) => r.json())
.then((data) => setAll_product(data))
.catch((err) => console.error("Error fetching products:", err));

// ------------------ LOAD CART DATA ------------------
const userId = localStorage.getItem("user-id");

if (userId) {
  // Logged-in user → fetch from backend
  fetch(BASE_URL + "/getcart", {
    headers: { "auth-token": userId },
  })
    .then((r) => r.json())
    .then((data) => {
      const backendCart = data.cartData || {};
      const cartObj = {};

      Object.entries(backendCart).forEach(([productId, qty]) => {
        cartObj[productId] = qty;
      });

      setCartItems(cartObj);
      localStorage.setItem("cartItems", JSON.stringify(cartObj));
    })
    .catch((err) => console.error("Error fetching cart:", err));
} else {
  // Guest user → LocalStorage
  const saved = localStorage.getItem("cartItems");
  if (saved) {
    try {
      setCartItems(JSON.parse(saved));
    } catch {
      setCartItems(getDefaultCart());
    }
  } else {
    setCartItems(getDefaultCart());
  }
}


}, []);

// Helper to update state and localStorage together
const persistLocal = (newCart) => {
setCartItems(newCart);
localStorage.setItem("cartItems", JSON.stringify(newCart));
};

const addToCart = async (itemId) => {
const newCart = { ...cartItems, [itemId]: (cartItems[itemId] || 0) + 1 };
persistLocal(newCart);

const userId = localStorage.getItem("user-id");
if (!userId) return;

try {
  await fetch(BASE_URL + "/addtocart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "auth-token": userId,
    },
    body: JSON.stringify({ productId: itemId }),
  });
} catch (err) {
  console.error("Error adding to cart:", err);
}


};

const removeFromCart = async (itemId) => {
const newCart = { ...cartItems };
if (newCart[itemId] > 1) {
newCart[itemId] -= 1;
} else {
delete newCart[itemId];
}
persistLocal(newCart);

const userId = localStorage.getItem("user-id");
if (!userId) return;

try {
  await fetch(BASE_URL + "/removefromcart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "auth-token": userId,
    },
    body: JSON.stringify({ productId: itemId }),
  });
} catch (err) {
  console.error("Error removing from cart:", err);
}


};

const getTotalCartAmount = () => {
let total = 0;
for (const item in cartItems) {
if (cartItems[item] > 0) {
const product = all_product.find(
(p) => p.id === Number(item)
);
if (product) total += product.new_price * cartItems[item];
}
}
return total;
};

const getTotalCartItems = () => {
let total = 0;
for (const item in cartItems) {
if (cartItems[item] > 0) total += cartItems[item];
}
return total;
};

const logout = () => {
localStorage.removeItem("auth-token");
localStorage.removeItem("user-id");
localStorage.removeItem("cartItems");
setCartItems(getDefaultCart());
window.location.replace("/login");
};

const contextValue = {
all_product,
cartItems,
addToCart,
removeFromCart,
getTotalCartItems,
getTotalCartAmount,
logout,
};

return (
<ShopContext.Provider value={contextValue}>
{props.children}
</ShopContext.Provider>
);
};

export default ShopContextProvider;

