import React from 'react'
import "./index.css"
const CalculatorApp = ({ eachItems, InputFunction}) => { 
    const {value } = eachItems
  return (
      <li onClick={()=>  InputFunction(value)}>
         {value}
      </li>
  )
}
export default CalculatorApp