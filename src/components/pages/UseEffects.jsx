import React, { useEffect } from 'react' 

function UseEffects() {
  
    useEffect(() => {
   alert("Show UseEffect")   
    
    }, [])
    
  
    return (
    <div className="container">
        <h3>Hello Effect</h3>
    </div>
  )
}

export default UseEffects