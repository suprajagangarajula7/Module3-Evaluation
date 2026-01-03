import React, { useEffect, useState } from "react";
import { getRestaurants } from "../apis/localStorage";
import Navbar from "../components/Navbar";
import RestaurantCard from "../components/RestaurantCard";

export default function CustomerDashboard(){

const[restaurants, setRastaurants]=useState([]);

useEffect(()=>{
    setRastaurants(getRestaurants());
},[])

return(
    <>
    <Navbar/>
    <div className="cards">
        {restaurants.map(r=>(
            <RestaurantCard key={r.restaurantId} data={r}/>
        ))}
    </div>

    </>
)
}