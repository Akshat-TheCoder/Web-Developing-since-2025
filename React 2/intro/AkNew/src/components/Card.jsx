import React from 'react'
import "./Card.css"
import img from "../assets/image23.jpg";

const Card = (props) => {
  return (
    <div className='card'>
        <img src={img} alt="h" width="90%"/>
        <h1>{props.title }</h1>
        <p>{props.description}</p>
    </div>
  )
}

export default Card
