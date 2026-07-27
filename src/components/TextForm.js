import React, { useState } from 'react'

export default function TextForm(props) {
  const handleUpClick = ()=>{
    console.log("uppercase was click...."+text)
    let newText = text.toUpperCase();
    setText(newText);
  }

  const handleLowerClick = ()=>{
    console.log("lowercase was clicked....")
    let newText = text.toLocaleLowerCase();
    setText(newText);
  }

  const handleClearClick = ()=>{
    console.log("clear text....")
    let newText = "";
    setText(newText);
  }

  const handleTitleClick = ()=>{
    console.log("Title case clicked....")
    let newText = text.toLocaleLowerCase()
                      .split(" ")
                      .map(word => 
                        word.charAt(0).toUpperCase() + word.slice(1)
                      ).join(" ")
    setText(newText);
  }
  const handleCopyClick = () =>{
    console.log("I ma copy");
    var text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
  }

  const handleExtraSpaces = () =>{
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "))
  }

  const handleItalicClick = ()=>{
    setIsItalic(true)
  }

  const handleOnChange = (event)=>{
    console.log("on change")
    setText(event.target.value);
  }
  const[text, setText] = useState('')
  const [isItalic, setIsItalic] = useState(false);
  return (
    <>
  <div className="container">
    <h1>{props.heading}</h1>
  <textarea className = "form-control" value={text} id="myBox" onChange={handleOnChange} rows="10"></textarea>
  <br></br>
  <button className="btn btn-primary mx-1" onClick={handleUpClick}>Convert to Uppercase</button>
  <button className="btn btn-primary mx-1" onClick={handleLowerClick}>Convert to Lowercase</button>
  <button className="btn btn-primary mx-1" onClick={handleTitleClick}>Convert to title case</button>
  <button className="btn btn-primary mx-1" onClick={handleExtraSpaces}>Handle Extra spaces</button>
  <button className="btn btn-primary mx-1" onClick={handleCopyClick}>Copy Text</button>
  <button className="btn btn-primary mx-1" onClick={handleItalicClick}>Italic Converter</button>
  <button className="btn btn-primary mx-1" onClick={handleClearClick}>Clear</button>
  </div>
  <div className="container my-3">
    <h2>Your Text summary</h2>
    <p>{text.split(" ").length} words and {text.length} characters</p>
    <p>{0.008*text.split(" ").length} minutes to read</p>
    <h2>Preview</h2>
    <p>{text}</p>
  </div>
  </>
  )
}
