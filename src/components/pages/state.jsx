import React, { useState } from 'react'

function UseState() {

  const [count, setCount] = useState(0)
  const [text, setText] = useState("Nothing")

  const changeHandler = (event) => {
    setText(event.target.value)
  }

  const upperCase = () => {
    let newText = text.toUpperCase()
    setText(newText)
  }

  const copyText = () => {
    navigator.clipboard.writeText(text)
    alert("Text Copied!")
  }

  const clearText = () => {
    setText("")
  }

  
  const Undotext = () => {
    setText (text.slice(0,-1)) 
    
  }

  return (
    <>

      <div className="container p-5">

        <h2>
          <b><u>Counter: {count}</u></b>
        </h2>

        <button
          className="btn btn-success me-2"
          onClick={() => setCount(count + 1)}
        >
          Click to Increase Counter
        </button>

        <button
          className="btn btn-danger"
          onClick={() => setCount(count - 1)}
        >
          Click to Decrease Counter
        </button>

        <br /><br />

        <label>
          <b>Your Message:</b>
        </label>

        <textarea
          placeholder="Type here..."
          className="form-control mt-3"
          onChange={changeHandler}
          value={text}
        ></textarea>

        <button
          className='btn btn-warning m-2 text-uppercase'
          onClick={upperCase}
        >
          Convert to Uppercase
        </button>

        <button
          className='btn btn-warning m-2'
          onClick={copyText}
        >
          Convert to Copy
        </button>

        <button
          className='btn btn-warning m-2'
          onClick={clearText}
        >
          Convert to Clear
        </button>

       <button
          className='btn btn-warning m-2'
          onClick={Undotext}
        >
          Undo
        </button>
 

        <h3 className="mt-2">
          <b><u>Preview:</u></b>
        </h3>

        <p className="mt-3">{text}</p>

      </div>

    </>
  )
}

export default UseState