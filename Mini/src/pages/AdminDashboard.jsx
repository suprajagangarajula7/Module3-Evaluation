import React from "react";
import{ useState, useEffect } from "react";
import { getRestaurants, saveRestaurants } from "../apis/localStorage";
import AddRestaurantForm from "../components/AddRestaurantForm";
import RestaurantCard from "../components/RestaurantCard";




export default function AdminDashboard(){
  const [restaurants, setRastaurants]=useState([]);

  useEffect(()=>{
    setRastaurants(getRestaurants());
  }, [])

   const deleteRestaurant=(id)=>{
    if(!window.confirm("Are yor sure you want to delete")) return;

    const updated= restaurants.filter(r=> r.restaurantId !==id);
    saveRestaurants(updated);
    setRastaurants(updated);
    alert("Deleted Successfully")
   };
   return(
    <>
    <Navbar/>
    <div className="dashboard">
        <AddRestaurantForm setRastaurants={setRastaurants}/>
        <div className="cards">
            <RestaurantCard
            key={r.restaurantId}
            data={r}
            isAdmin
            onDelete={deleteRestaurant}/>
            
        </div>
    </div>
    </>
   )

}