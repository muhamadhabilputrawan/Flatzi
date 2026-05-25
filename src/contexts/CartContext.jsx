import { createContext, useState } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
    const [cart, setCart] = useState([]);

    function updateCart(product, qty) {
        // cek apakah produk sudah ada di cart
        let checkProduct = cart.find((item) => item.id == product.id);

        // jika produk sudah ada di cart, update qty  1
        if (checkProduct) {
            setCart((prev) => {
                return prev.map((item) => {
                    if (item.id === product.id) {
                        // keluarkan nilai product yg sudah ada, update qty nya
                        return {
                            ...item,
                            // ... {}ambil objek
                            qty: item.qty + qty
                        };
                    } else {
                        // jika yang lagi diakses loop bukan produk yang dimaksud, nilai sebelumnya tidak berubah,tambah product
                        return item;
                    }
                })
            }
            );
        } else {
            // jika produk yang akan ditambahkan belum ada di keranjang, tambah produk baru
            let newProduct = {
                id: product.id,
                title: product.title,
                images: product.images,
                price: product.price,
                qty: qty // qty ambil dari parameter func
            };

            // keluarkan nilai array yang sebelumnya [...], tambahkan product baru
            setCart((prev) => [...prev, newProduct]);
            // [... ambil dari array]
        }

        console.log(cart)
    }

function addQty(ProductId){
    // update data cart di state sesuai id yang mau diupdate
    setCart((prev) => {
        return prev.map((item) => {
            if(item.id == ProductId){
                return { ...item, qty: item.qty + 1 }
            }else{
                // jika yg di looping bukan id product yang dimaksud, jangan diubah qty
                return item;
            }
        })
    })
}

function minQty(ProductId){
    setCart((prev)=>{
        return prev.map((item) => {
            // cek jika yg di looping, id yg mau diupadte dan qty saat ini lebih dari 1, jika qty saat ini sudah 1 jangan dikuarangin lgi qtynya
            if(item.id == ProductId && item.qty>1){
                return{...item,qty : item.qty - 1}
            }else{return item}
        })
    })
}

function deleteCart(ProductId){
    setCart((prev) => {
        // keluarkan semua item kecuali yang id nya sama dengan ProductId
        return prev.filter((item) => item.id != ProductId);
    })
}

function deleteProduct(ProductId){
    //filter : cari produk, != yang id nya bukan yang mau dihapus 
    setCart((prev) => prev.filter((item)=> item.id != ProductId))
}

function deleteAll(){
    // kosongkan cart
    setCart([]);
}

// function notifC(){
//     setCart([]);
// }


    return (
        <CartContext.Provider value={{ cart, updateCart,addQty,minQty,deleteCart,deleteProduct,deleteAll}}>
            {children}
        </CartContext.Provider>
    );
}