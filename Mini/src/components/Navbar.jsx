import { useContext, useRef, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getRestaurants } from "../apis/localStorage";


export default function Navbar(){
    const {user, logout}=useContext(AuthContext);

    const searchRef=useRef();
    const[search, setSearch]=useState("");
        const[type, setType]= useState("");
        const[parking, setPParking]=useState("");
        const[filteredData, setFilteredData]=useState([]);
    
        useEffect(()=>{
            searchRef.current.focus();
        },[])

        useEffect(()=>{
           let data= getRestaurants();
           if(search){
            data=data.filter(
                r=>
                    r.restaurantName.toLowerCase().includes(search.toLowerCase())||
                     r.address.toLowerCase().includes(search.toLowerCase())
            )
           }
           if(type){
            data= data.filter(r=> r.type===type);
           }
            if(parking){
            data= data.filter(r=> 
                parking=== "true" ? r.parkingLot : 
            );
           }
        })
        
}