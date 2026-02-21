import React, { useState } from 'react'

function CustomizedNav({product , price , brand , setA}) {
    function updateA(){
   setA("hello tamil")
  }
  return (
   <div>
   <p>{product}</p>
   <p>{price}</p>
   <p>{brand}</p>
   <button onClick={updateA}>updateA</button>
  
   </div>
  )
}

export default CustomizedNav