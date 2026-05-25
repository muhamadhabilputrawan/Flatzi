import { Card, Button, ButtonGroup } from "flowbite-react";
import { CartContext } from "../contexts/CartContext";
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";


export default function Checkout() {
    const { cart,deleteAll} = useContext(CartContext);
    const navigate = useNavigate();

    const totalHarga = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

    const biayaAplikasi = totalHarga * 0.11;

    const totalBayar = totalHarga + biayaAplikasi;

    function handleNotif(){
        deleteAll();
        navigate("/",{ state: {habil: true} });
    }

 
    return (
        <>
            <Card className="block  mx-auto my-25 w-4xl">
                <div className="mb-4 flex items-center justify-between">
                    <h5 className="text-xl font-bold leading-none text-gray-900 dark:text-white">ChekOut</h5>
                </div>
                <div className="flow-root">
                    <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                        {
                            cart.map((item, index) => (
                                <li className="py-3 sm:py-4">
                                    <div className="flex items-center space-x-4">
                                        <div className="shrink-0">
                                            <img
                                                alt="Neil image"
                                                height="50"
                                                src={item.images ? item.images[0] : ''}
                                                width="50"
                                                className=""
                                            />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-medium text-gray-900 dark:text-white">{item.title}</p>
                                            <p className="truncate text-sm text-gray-500 dark:text-gray-400">X {item.qty}</p>
                                        </div>
                                        <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">${item.price}</div>
                                    </div>
                                </li>
                            ))
                        }
                        <div className="text-2xl font-bold ">
                            <h1>Detail Pembayaran</h1>
                        </div>
                        <div>
                            <div className="flex justify-between">
                                <span className=" font-light">Total Harga Produk</span>
                                <span>${totalHarga}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="font-light">Biaya Aplikasi</span>
                                <span>${biayaAplikasi}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="font-light">Total Harga Bayar</span>
                                <span>${totalBayar}</span>
                            </div>
                            <Button className="my-2 bg-blue-500 flex justify-self-end" onClick={handleNotif}>
                                Selesaikan Pembayaran
                            </Button>
                        </div>
                    </ul>
                </div>
            </Card>
        </>
    )
}