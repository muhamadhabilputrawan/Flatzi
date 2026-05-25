import { useState,useEffect } from "react";
import ProfileComponent from "../components/ProfileComponent";
import { Spinner } from "flowbite-react";

export default function Dashboard(){
    const [loading,setLoading] = useState(true);
    const[profile,setProfile] = useState(null);
   async function userprofile() {
  const url = "https://api.escuelajs.co/api/v1/users";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    setProfile(result[0]);
    setLoading(false);   
  } catch (error) {
    console.error(error.message);
  }
}

useEffect (() => {
  userprofile();
},[]);

if(loading){
  return(
    <div className="flex justify-center">
      <Spinner aria-label="default status example" />
      Sedang Mengambil Data
    </div>
  )
}




    return(
       <ProfileComponent habil={profile}/>
    )
}