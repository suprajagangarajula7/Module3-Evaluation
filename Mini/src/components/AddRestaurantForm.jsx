import { useState } from "react";
import React from "react";
import { getRestaurants,saveRestaurants } from "../apis/localStorage";
import { Form } from "react-router-dom";

const IMAGE=  "https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg"

export default function AddRestaurantForm(){
    const[form, setForm]=useState({
  "restaurantID": 26,
  "restaurantName": "1135 AD",
  "address": "Jaipur, Amber Fort, Rajasthan",
  "type": "Rajasthani",
  "parkingLot": true,
  "image": IMAGE
});

const handleAdd=()=>{
    if(!form.restaurantName || !form.address){
        alert("Form cannot be Empty");
        return
    };
    const date= getRestaurants();
    const newRestaurant={
        ...form, restaurantID: Data.now()
    };
    const updated=[...data, newRestaurant];
    saveRestaurants(updated);
    setRestaurant(updated);
    alert("Restaurant Added");
}
return(
    <div className="sidebar">
        <h3>Add Restaurant</h3>
        <input type="text" placeholder="Restaurant name" onChange={e=> setForm({...form, restaurantName: e.target.value})}/>
        <input type="text" placeholder="Address" onChange={e=> setForm({...form, address: e.target.value})}/>

        <select onChange={e=> setForm({...form, type:e.target.value})}>
            <option>Rajasthani</option>
            <option>Gujarati</option>
            <option>Mughlai</option>
            <option>Jain</option>
            <option>Thai</option>
            <option>North Indian</option>
            <option>South Indian</option>
        </select>
         <select onChange={e=> setForm({...form, parkingLot:e.target.value})}>
            <option value="true">Parking Available</option>
            <option value="false">No Parking</option>
        </select>
        <button onClick={handleAdd}>Add</button>
    </div>
)

}