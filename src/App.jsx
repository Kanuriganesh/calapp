import React, { useState } from 'react'
import "./index.css"
import CalculatorApp from './CalculatorApp'
const App = () => {
  const array = [
    {
      value: 1
    },
    {
      value: 2
    },
    {
      value: 3
    }
    ,
    {
      value: 4
    }
    ,
    {
      value: 5
    }
    ,
    {
      value: 6
    }
    ,
    {
      value: 7
    }
    ,
    {
      value: 8
    }
    ,
    {
      value: 9
    }
    ,
    {
      value: "/"
    }
    ,
    {
      value: "*"
    }
    ,
    {
      value: "-"
    }
    ,
    {
      value: 0
    }
    ,
    {
      value: "+"
    }
    ,
    {
      value: "="
    }
    ,
    {
      value: "Clear"
    }
  ]
  const [inputEl, setInputEl] = useState(0)
  const [result, setResult] = useState("Result")

  const InputFunction = (inputvalue) => {
    console.log("main", inputvalue === "Clear")
    console.log(inputvalue)
    if (inputvalue === "=") {
      try {
        const mathExp = document.getElementById("inputElement").textContent
        const result1 = new Function("return " + mathExp)();
        setResult(result1)
      }
      catch (err) {
        setResult("Error", err);
      }
    }
    else if (inputvalue === "Clear") {
      console.log("clear the input ")
      setInputEl(0)
      setResult("Result")
    }
    else {
      if (inputEl === 0) {
        setInputEl(inputvalue)
      }
      else {
        setInputEl(prevState => prevState + "" + inputvalue)
      }
    }
  }
  console.log(inputEl)
  return (
    <div>
      <h1>React Calculator</h1>
      <div id="inputElement" className='inputContainer'>
        {inputEl}
      </div>
      <div className='resultContainer'>
        {result}
      </div>
      <ul>
        {
          array?.map(eachItems => (
            <CalculatorApp InputFunction={InputFunction} key={eachItems?.value} eachItems={eachItems} />
          ))
        }
      </ul>
    </div>
  )
}
export default App