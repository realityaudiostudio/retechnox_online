import React, { useState } from 'react';
import Burger from "../../assets/burger.png";
import './items.css';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

function Items() {
    const [qty,setQty] = useState(1);
    const location = useLocation();
    const food = location.state;
    function decrease()
    {
        if(qty<=1)
        {
            setQty(1);
        }
        else{
            setQty(qty-1);
        }
    }
    function increase()
    {
        if(qty>=food.total_qty)
        {
            setQty(food.total_qty);
        }
        else
        {
            setQty(qty+1);
        }
        
    }
    function handleOrder()
    {
        axios.post('http://localhost:3000/orders',{
            name:food.name,
            qty:qty
        }).then(response =>{console.log(response.data);
            alert("Order Placed Succesfully !");
        }).catch(error => console.log(error));
    }

  return (
    <div className='item-ind'>
        <div className='big-image'>
            <img src={food.image}/>
        </div>
        <div className='item-header'>
            <h1>{food.name}</h1>
            <div className='rupee'>
                <p>Rs.{food.price}</p>
            </div>
        </div>
        <p className='about'>{food.desc}</p>
        <div className='final'>
            <div>
                <button onClick={decrease}>-</button>
                <p>{qty}</p>
                <button onClick={increase}>+</button>
            </div>
            <div className='buynow'>
                <button onClick={handleOrder}>Buy Now</button>
            </div>
        </div>
    </div>
  )
}

export default Items