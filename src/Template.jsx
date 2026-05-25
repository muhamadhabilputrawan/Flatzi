import { Outlet } from "react-router-dom";
import NavbarComponent from "./components/NavbarComponent";
import AuthProvider from "./contexts/AuthContext";
import CartProvider from "./contexts/CartContext";

export default function Template(){
  return (
        <>
        {/* menentukan file mana aja yang boleh pake data dari context AuthProvider */}
        <AuthProvider>
            <CartProvider>  
                <NavbarComponent />
                {/* Sama kaya @yield di laravel, menyediakan wadah konten dinamis yg akan berubah tiap halaman */}
                <Outlet />
            </CartProvider>
        </AuthProvider>
        </>
    )
}