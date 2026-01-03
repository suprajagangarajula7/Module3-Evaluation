import React from "react";
import { useNavigate } from "react-router-dom";

export default function RestaurantCard({data, isAdmin, onDelete}){
    const navigate=useNavigate();
    return(
        <div className="card">
            <img src={data.image} alt={data.restaurantName}/>
            <h4>{data.restaurantName}</h4>
            <p>{data.address}</p>
            <p>{data.type}</p>
            <p>{data.parkingLot ? "Parking Available" : "No parking"}</p>
            {isAdmin &&(
                <>
                 <button onClick={()=> navigate(`/admin/restaurants/update/${data.restaurantId}`)}>Update</button>
                  <button onClick={()=> onDelete(data.restaurantId)}>Delete</button>
                </>
            )}

        </div>
    )

}