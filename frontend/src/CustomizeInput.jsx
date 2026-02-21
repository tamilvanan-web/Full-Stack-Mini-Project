import React, { useState } from 'react'

function CustomizeInput() {
  const [error,setUserError] = useState("");
  const [i,setEmailError] = useState("");
  

  const Validate = (value)=>{
    if(value === 0){
      setUserError("UserName Required");
    }else if(value.length < 3){
      setUserError("UserName must be 3 characters")
    }else{
      setUserError("")
    }
  }

  
  const Email = (value)=>{
    if(!value.includes("@")){
      setEmailError("Invalid Email");
    }else{
      setEmailError("");
    }
  }

  const Login=()=>{
    if(error || i){
      alert("Invalid Username Or email");
    }else{
      alert("");
    }
  }
    
  
   return (
    <div>
    
    <input type='text' placeholder='Username' onChange={(e)=> Validate(e)}></input>
    <span >{error}</span>
    <br></br>
    <input type='text' placeholder='Email' onChange={(e)=> Email(e)}></input>
    <span>{i}</span>
    <button onClick={Login}>Login</button>
    </div>
  )}


export default CustomizeInput
