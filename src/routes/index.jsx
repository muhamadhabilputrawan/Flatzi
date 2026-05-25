import { createBrowserRouter } from "react-router-dom";
import App from "../App";
// import Product from "../pages/Product";
import Template from "../Template";
import Dashboard from "../pages/Dashboard";
import MoreDetail from "../pages/MoreDetail";
import ProductCategory from "../pages/ProductCategory";
import Login from "../pages/Login";
import Cart from "../pages/Cart";
import { auth } from "../middleware/Auth";
import { guest } from "../middleware/guest";
import Checkout from "../pages/Checkout";



export const router = createBrowserRouter([


    // membuat  variable penampung route, pake export untuk digunakan file lain
    // mendatarkan routing/route

    {
        path: "/",
        element: <Template />,
        children: [
            {
                path: "/",//url path
                element: <App /> //view
            },
            {
                path: "/moredetail",
                element: <MoreDetail/>                
            },
             {
                path:"/dashboard",
                element:<Dashboard/>
            },
            {
                path:"/categories/:categoriesId",
                element:<ProductCategory/>
            },
            {
                path:"/login",
                // seblum kehalaman login check middleware guest
                loader:guest,
                element:<Login/>
            },
            
            // path dinamis ditandai dengan dua (:) 
        ],
        
        
        

    },
    // kelompok path yang harus diakses setelah login 
    {
        path:"/",
        element:<Template/>,
        // panggil middleware sblm akses ke halaman
        loader: auth,
        children: [
            {
                path:"/cart",
                element:<Cart/>
            },
            {
                path:"/checkout",
                element:<Checkout/>,
            }

        ],

    }  
])