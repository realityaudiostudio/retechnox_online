import React from "react";
import "./FoodCard.css";
import LogReact from "../assets/react.svg";

function FoodCard({
  name,
  price,
  image
}) {
  return (
    <div className="card-food">
        <img src={image}/>
        <div className="card-det">
          <p>{name}</p>
          <h3>{price}</h3>
        </div>
    </div>
  );
}

export default FoodCard;