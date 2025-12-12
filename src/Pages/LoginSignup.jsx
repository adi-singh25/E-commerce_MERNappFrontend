// import React from 'react'
// import './css/LoginSignup.css'
// import { useState } from 'react';

// const LoginSignup = () => {

//   const  [state,setState]=useState("Login");

//   const [formData,setFormData]=useState({
//     username:"",
//     password:"",
//     email:""
//   })

//   const  changeHandler=(e)=>{

//       setFormData({...formData,[e.target.name]:e.target.value})

//   }


//   // creating two function for sign up and login detail to  meet the end point api 

//   const  login =async()=>{

//     console.log("login is executed",formData);

//     let responseData;
//     await fetch('http://localhost:4000/login',{
//       method:'POST',
//       headers:{
//         Accept:'application/form-data',
//         'Content-Type':'application/json',
//       },
//       body:JSON.stringify(formData),
//     }).then((response)=>response.json()).then((data)=> responseData=data)

//     if(responseData.success){
//       localStorage.setItem('auth-token',responseData.token);
//       window.location.replace("/")
//     }
//     else{
//       alert(responseData.errors)
//     }

//   }

//   const  signup=async ()=>{

//     console.log(" sign up page  is executed",formData);

//     let responseData;
//     await fetch('http://localhost:4000/signup',{
//       method:'POST',
//       headers:{
//         Accept:'application/form-data',
//         'Content-Type':'application/json',
//       },
//       body:JSON.stringify(formData),
//     }).then((response)=>response.json()).then((data)=> responseData=data)

//     if(responseData.success){
//       localStorage.setItem('auth-token',responseData.token);
//       window.location.replace("/")
//     }
//     else{
//       alert(responseData.errors)
//     }

//   }
//   return (
//     <div  className='loginsignup'>
//       <div className="loginsignup-container">
//         <h1>{state}</h1>
//         <div className="loginsignup-fields">
//         {state==='Sign Up'?<input name='username' value ={formData.username}  onChange={changeHandler} type="text" placeholder='Your Name'/>:<></>}  
//           <input  name="email" value={formData.email} onChange={changeHandler}type="email" placeholder='Email Address'/>
//           <input  name="password" value={formData.password} onChange={changeHandler}type="password"placeholder='Password'/>

//         </div>
//         <button  onClick={()=>{state==="Login"?login():signup()}}>Continue</button>

//         {state==="Sign Up"? <p className="loginsignup-login">Already Have an account? <span onClick={()=>{setState('Login')}}>Login here</span></p>:
//          <p className="loginsignup-login">  Create An Account? <span onClick={()=>{setState('Sign Up')}}> Click Here</span></p>}
//          <div className="loginsignup-agree">
       
       
//           <input type="checkbox" name=''  id='' />
//           <p>By Continuing , I Agree  to  the term  of use  & privacy policy.

//           </p>

           
//         </div>
//       </div>
      
//     </div>
//   )
// }

// export default LoginSignup










// 


/*

import React, { useState } from 'react';
import './css/LoginSignup.css';

const LoginSignup = () => {

  const [state, setState] = useState("Login");

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: ""
  });

  const changeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const login = async () => {
    let responseData;

    await fetch('http://localhost:4000/login', {
      method: 'POST',
      headers: {
        Accept: 'application/form-data',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    }).then((response) => response.json())
      .then((data) => (responseData = data));

    if (responseData.success) {
      localStorage.setItem('auth-token', responseData.token);
      window.location.replace("/");
    } else {
      alert(responseData.errors);
    }
  };

  const signup = async () => {
    let responseData;

    await fetch('http://localhost:4000/signup', {
      method: 'POST',
      headers: {
        Accept: 'application/form-data',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    }).then((response) => response.json())
      .then((data) => (responseData = data));

    if (responseData.success) {
      localStorage.setItem('auth-token', responseData.token);
      window.location.replace("/");
    } else {
      alert(responseData.errors);
    }
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">

        <h1>{state}</h1>

        <div className="loginsignup-fields">
          {state === "Sign Up" && (
            <input
              name="username"
              value={formData.username}
              onChange={changeHandler}
              type="text"
              placeholder="Your Name"
            />
          )}

          <input
            name="email"
            value={formData.email}
            onChange={changeHandler}
            type="email"
            placeholder="Email Address"
          />

          <input
            name="password"
            value={formData.password}
            onChange={changeHandler}
            type="password"
            placeholder="Password"
          />
        </div>

        <button onClick={() => (state === "Login" ? login() : signup())}>
          Continue
        </button>

        {state === "Sign Up" ? (
          <p className="loginsignup-login">
            Already have an account?
            <span onClick={() => setState("Login")}> Login here</span>
          </p>
        ) : (
          <p className="loginsignup-login">
            Create an Account?
            <span onClick={() => setState("Sign Up")}> Click here</span>
          </p>
        )}

        <div className="loginsignup-agree">
          <input type="checkbox" />
          <p>By continuing, I agree to the Terms of Use & Privacy Policy.</p>
        </div>

      </div>
    </div>
  );
};

export default LoginSignup;

*/

// LoginSignup.jsx


/*
import React, { useState } from "react";
import "./css/LoginSignup.css";

const LoginSignup = () => {
  const [state, setState] = useState("Login");
  const [formData, setFormData] = useState({ username: "", password: "", email: "" });

  const changeHandler = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const login = async () => {
    try {
      const res = await fetch("http://localhost:4000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        localStorage.setItem("auth-token", data.token);
        localStorage.setItem("user-id", data.userId);
        // optional: persist cart locally
        if (data.cartData) localStorage.setItem("cartData", JSON.stringify(data.cartData));
        window.location.replace("/");
      } else {
        alert(data.errors);
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Login failed. See console.");
    }
  };

  const signup = async () => {
    try {
      const res = await fetch("http://localhost:4000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        localStorage.setItem("auth-token", data.token);
        localStorage.setItem("user-id", data.userId);
        if (data.cartData) localStorage.setItem("cartData", JSON.stringify(data.cartData));
        window.location.replace("/");
      } else {
        alert(data.errors);
      }
    } catch (err) {
      console.error("Signup error:", err);
      alert("Signup failed. See console.");
    }
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>{state}</h1>
        <div className="loginsignup-fields">
          {state === "Sign Up" && (
            <input name="username" value={formData.username} onChange={changeHandler} type="text" placeholder="Your Name" />
          )}
          <input name="email" value={formData.email} onChange={changeHandler} type="email" placeholder="Email Address" />
          <input name="password" value={formData.password} onChange={changeHandler} type="password" placeholder="Password" />
        </div>

        <button onClick={() => (state === "Login" ? login() : signup())}>Continue</button>

        {state === "Sign Up" ? (
          <p className="loginsignup-login">Already Have an account? <span onClick={() => setState("Login")}>Login here</span></p>
        ) : (
          <p className="loginsignup-login">Create An Account? <span onClick={() => setState("Sign Up")}> Click Here</span></p>
        )}

        <div className="loginsignup-agree">
          <input type="checkbox" />
          <p>By Continuing, I Agree to the Terms of Use & Privacy Policy.</p>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;


*/

import React, { useState } from "react";
import "./css/LoginSignup.css";

const LoginSignup = () => {
  const [state, setState] = useState("Login");
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ========================================
  // LOGIN
  // ========================================
  const login = async () => {
    try {
      const res = await fetch("http://localhost:4000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();
      console.log("Login response:", data);

      if (data.success) {
        // Save token and user ID
        localStorage.setItem("auth-token", data.token);
        localStorage.setItem("user-id", data.userId);

        // Save cart from backend
        if (data.cartData)
          localStorage.setItem("cartItems", JSON.stringify(data.cartData));

        window.location.replace("/");
      } else {
        alert(data.errors);
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Login failed. Check console.");
    }
  };

  // ========================================
  // SIGNUP
  // ========================================
  const signup = async () => {
    try {
      const res = await fetch("http://localhost:4000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username, // backend expects "username"
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();
      console.log("Signup response:", data);

      if (data.success) {
        localStorage.setItem("auth-token", data.token);
        localStorage.setItem("user-id", data.userId);

        // empty cart
        localStorage.setItem("cartItems", JSON.stringify(data.cartData || {}));

        window.location.replace("/");
      } else {
        alert(data.errors);
      }
    } catch (err) {
      console.error("Signup error:", err);
      alert("Signup failed. Check console.");
    }
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>{state}</h1>

        <div className="loginsignup-fields">
          {state === "Sign Up" && (
            <input
              name="username"
              value={formData.username}
              onChange={changeHandler}
              type="text"
              placeholder="Your Name"
            />
          )}

          <input
            name="email"
            value={formData.email}
            onChange={changeHandler}
            type="email"
            placeholder="Email Address"
          />

          <input
            name="password"
            value={formData.password}
            onChange={changeHandler}
            type="password"
            placeholder="Password"
          />
        </div>

        <button onClick={() => (state === "Login" ? login() : signup())}>
          Continue
        </button>

        {state === "Sign Up" ? (
          <p className="loginsignup-login">
            Already Have an account?{" "}
            <span onClick={() => setState("Login")}>Login here</span>
          </p>
        ) : (
          <p className="loginsignup-login">
            Create An Account?{" "}
            <span onClick={() => setState("Sign Up")}>Click Here</span>
          </p>
        )}

        <div className="loginsignup-agree">
          <input type="checkbox" />
          <p>
            By Continuing, I Agree to the Terms of Use & Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
