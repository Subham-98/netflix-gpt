// import React from 'react'
// import {useState} from "react";
// import Header from './Header'
// const Login = () => {
//     const [isSignInForm, setIsSignInForm] = useState(true);
//     const toggleSignInForm = () => {
//         setIsSignInForm(!isSignInForm);
//     };
//   return (
//     <div >
//         <Header />
       
//         < img 
//           //className="absolute inset-0 w-full h-full object-cover -z-10"   // ✅ ADD THIS
//   src="https://assets.nflxext.com/ffe/siteui/vlv3/cc73e7c7-7860-4ef4-8fc8-1baf24569d2f/web/IN-en-20260126-TRIFECTA-perspective_90d714e8-acc9-4253-ab46-ca6b349c1989_large.jpg"
//   alt="Netflix homepage background"


//           //      src="https://assets.nflxext.com/ffe/siteui/vlv3/cc73e7c7-7860-4ef4-8fc8-1baf24569d2f/web/IN-en-20260126-TRIFECTA-perspective_90d714e8-acc9-4253-ab46-ca6b349c1989_large.jpg" 
//       //  src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHJKigrNylgSzCJNPPCTg_voOz2YxPb9Ibhw&s"
//        // alt="Netflix homepage background"
//         />
       
//         <form className="w-3/12 absolute p-12 bg-black my-36 mx-auto right-0 left-0 text-white">
//         <h1 className='font-bold text-3xl py-4'>{isSignInForm ? "Sign In" : "Sign Up"}</h1>
//         <input type="text" placeholder='Email Address' className='p-4 my-4 w-full bg-gray-700'/>
//         <input type="password" placeholder='Password' className='p-4 my-4 w-full bg-gray-700' />
//         <button className='p-4 my-6 bg-red-700 w-full rounded-lg'>Sign In</button>
//         <p className='py-6' onClick={toggleSignInForm}>
//             New to Netflix? Sign up Now</p> 
//         </form>
//     </div>
    
//   );
// };

// export default Login

import React, { useState } from "react";
import Header from "./Header";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);

  return (
    <div className="relative min-h-screen">
      <Header />

      {/* Background Image */}
      <img
        className="absolute inset-0 w-full h-full object-cover -z-10"
        src="https://assets.nflxext.com/ffe/siteui/vlv3/cc73e7c7-7860-4ef4-8fc8-1baf24569d2f/web/IN-en-20260126-TRIFECTA-perspective_90d714e8-acc9-4253-ab46-ca6b349c1989_large.jpg"
        alt="Netflix homepage background"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60 -z-10"></div>

      {/* Sign In / Sign Up Form */}
      <form className="absolute w-3/12 p-12 bg-black text-white rounded-lg top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <h1 className="font-bold text-3xl py-4">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h1>

        {!isSignInForm && (
          <input
            type="text"
            placeholder="Full Name"
            className="p-4 my-4 w-full bg-gray-700 rounded"
          />
        )}

        <input
          type="text"
          placeholder="Email Address"
          className="p-4 my-4 w-full bg-gray-700 rounded"
        />

        <input
          type="password"
          placeholder="Password"
          className="p-4 my-4 w-full bg-gray-700 rounded"
        />

        <button className="p-4 my-6 bg-red-700 w-full rounded-lg">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>

        <p
          className="py-4 cursor-pointer text-sm text-gray-400 hover:underline"
          onClick={() => setIsSignInForm(!isSignInForm)}
        >
          {isSignInForm
            ? "New to Netflix? Sign up now"
            : "Already a member? Sign in"}
        </p>
      </form>
    </div>
  );
};

export default Login;
