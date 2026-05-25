
import { redirect } from "react-router-dom";

export function guest(){
    const token = localStorage.getItem("access_token");
   
    // kalo udah ada token, gak bisa akses 
    if(token){
       
        return redirect("/cart");
    }

    return null
}