import React, { useEffect } from 'react' 

function UseEffects() {
  
    useEffect(() => {

        setTimeout(() => {
           fetch('https://fakestoreapi.com/products/')
            .then(res=>res.json())            
            .then(json=>console.log(json))
        },5000);
      
    
    }, [])
    
  
    return (
    <div className="container">
        <h3>Hello Effect</h3>
    </div>
  )
}

export default UseEffects