import axios from "axios";
export const fetchRestaurants= ()=> 
    axios.get("/api").catch(()=>({data: []}));