// import { log } from "node:console";
// import { access } from "node:fs";
import { createContext } from "react";
import { useState} from "react";

export const  AuthContext = createContext();
// tidak ada html jadi tanpa default

export default function AuthProvider({children}){

    const[isLogin,setIsLogin]= useState(localStorage.getItem("access_token"));
    // ganti dari state null menjjadi getItem acces_token agar saat di refresh tidak hilang

    // useEffect(()=> {

        
    // },[]);

    function checkLogin(){
        if(localStorage.getItem("access_token")) {
            setIsLogin(localStorage.getItem("access_token"));
        }
    }

    function logout(){
        // hapus token di localstorage
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        // kosongkan data agar btn logout hilang
        setIsLogin(null);
    }


    // daftarkan  data/func  yang akan di gunakan di file lain

return(
    // value : nama2 data/func yang akan di buat global/dibolehkan untuk akses file lain
    <AuthContext.Provider value={{isLogin,checkLogin,logout}}> 
    {children}
    </AuthContext.Provider>
)

}

