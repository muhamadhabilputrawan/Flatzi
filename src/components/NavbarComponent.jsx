import {
    Avatar,
    Button,
    Dropdown,
    DropdownDivider,
    DropdownHeader,
    DropdownItem,
    Navbar,
    NavbarBrand,
    NavbarToggle,
} from "flowbite-react";
import { Link, useNavigate } from "react-router-dom";
import { Badge } from "flowbite-react";


import imgLogo from"../assets/logo.jpg";
import { FcPaid } from "react-icons/fc";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { CartContext } from "../contexts/CartContext";
// import { useEffect, useState } from "react";


export default function NavbarComponent() {
    // menggunakan context : const {namadariContext} = useContext(file)
    const{isLogin,logout} = useContext(AuthContext);
    const navigate = useNavigate();
    const{cart} = useContext(CartContext);


    // di context gak bisa pake navigate jadi disini
    function handleLogout(){
        // panggil yng dari context
        logout();
        // pindahkan halaman
        navigate("/login")
    }





    // const[isLogin,setIsLogin]= useState(null);

    // // ketika membuka navbar,cek token . kalo ada, simpan di state
    // useEffect(()=> {
    //     if(localStorage.getItem("access_token")) {
    //         setIsLogin(localStorage.getItem("access_token"));
    //     }
    // },[]);
    // // hanya di gunakan sekali kalo global pake use context (context )

    return (
        <Navbar fluid rounded>
            <NavbarBrand className=" h-12" href="https://flowbite-react.com">
                <img src={imgLogo} className="w-12 h-12 mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
                <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Book Lite</span>
            </NavbarBrand>
            <div className="flex md:order-2">
                <Link to="/cart" className="relative">
                <Badge color="failure" className="rounded-full absolute top-0 left-0" > 
                    {cart.length} </Badge>
                <FcPaid className="text-4xl me-3 mt-1"/>
                </Link>
                <Dropdown
                    arrowIcon={false}
                    inline
                    label={
                        <Avatar alt="User settings" img="https://flowbite.com/docs/images/people/profile-picture-5.jpg" rounded />
                    }
                >
                    <DropdownHeader>
                        <span className="block text-sm">Bonnie Green</span>
                        <span className="block truncate text-sm font-medium">name@flowbite.com</span>
                    </DropdownHeader>
                    <DropdownItem as={Link} to="/dashboard">Dashboard</DropdownItem>
                    <DropdownItem>Settings</DropdownItem>
                    <DropdownItem>Earnings</DropdownItem>
                    <DropdownDivider />
                    <DropdownItem>Sign out</DropdownItem>
                </Dropdown>
                <NavbarToggle />
                {
                    isLogin && (
                        <Button color="red" className="ms-2" onClick={handleLogout}>Log Out</Button>
                    )
                }
            </div>
            
        </Navbar>
    );

}