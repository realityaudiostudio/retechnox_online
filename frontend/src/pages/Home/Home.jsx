import React, { useEffect, useState } from 'react'
import FoodCard from '../../components/FoodCard'
import Search from "../../assets/search.svg"
import Bell from "../../assets/bell.svg";
import Man from "../../assets/man.svg";
import './home.css'
import { Link } from 'react-router-dom';
import axios from 'axios';

function Home() {

    // const foodItems = [
    //     {id:1,name:"Clasic Burger",price:"200",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd",desc:"This is tasty burger"},
    //     {id:2,name:"Crucnhy Sandwich",price:"500",image:"https://images.unsplash.com/photo-1553909489-cd47e0907980",desc:"This is tasty sandwich"},
    //     {id:3,name:"Kerala Porotta",price:"60",image:"https://images.unsplash.com/photo-1683533743190-89c9b19f9ea6",desc:"This is superb kerala style food"},
    //     {id:4,name:"Chicken Special" , price:"250" , image:"https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f",desc:"Kerala special Chicken fried"},

    // ];

    const [foodItems,setFoodItems] = useState([]);

    useEffect(()=> {
        axios.get('http://localhost:3000/foods').then(response => setFoodItems(response.data)).catch(error => console.log(error));
    },[]);

  return (
    <div className='homey'>
        <div className='header'>
            <h1>Quick Bite</h1>
            <div className='icons'>
                <img src={Search}/>
                <img src={Bell}/>
            </div>
        </div>
        <div className='banner'>
            <div className='ban-det'>
                <h1>New Year Offer</h1>
                <p>Only upto 25 dec</p>
                <button>Grab Now</button>
            </div>
            <img src={Man}/>
        </div>
        <p className='ord'>Order Now</p>
        <div className='crd no-scrollbar'>
            {foodItems.map((item)=>(
                    <Link key={item.id} to='/items' state={item}>
                        <FoodCard name={item.name} price={item.price} image={item.image}/>
                    </Link>
            ))}
                {/* <Link to='/items' state={{
                name:"Crucnhy Sandwich" , price:"500",image:"https://images.unsplash.com/photo-1553909489-cd47e0907980"
            }}>
                    <FoodCard name="Crucnhy Sandwich" price="500" image="https://images.unsplash.com/photo-1553909489-cd47e0907980"/>
                </Link>
                 <Link to='/items' state={{
                name:"Kerala Porotta" , price:"60" ,image:"https://images.unsplash.com/photo-1683533743190-89c9b19f9ea6"
            }}>
                    <FoodCard name="Kerala Porotta" price="60" image="https://images.unsplash.com/photo-1683533743190-89c9b19f9ea6"/>
                </Link> */}
        
        </div>
    </div>
  )
}

export default Home