import { useState, useEffect, useContext } from "react";
import BannerComponent from "./components/BannerComponent";
// import NavbarComponent from "./components/NavbarComponent";
import CardList from "./components/CardList";
import { Alert, Button } from "flowbite-react";
import { Link,useLocation } from "react-router-dom";
import { Spinner } from "flowbite-react";
import { FaCheckCircle } from "react-icons/fa";
import { Card } from "flowbite-react";




export default function App() {
  const [CategoryProduct, setCategoryProduct] = useState([]);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const location = useLocation();


  async function getDataCategories() {
    const url = "https://api.escuelajs.co/api/v1/categories";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      // console.log(result);
      // Save data result ke state categoryProduct
      setCategoryProduct(result.slice(0, 4));
      setLoading(false);
    } catch (error) {
      console.error(error.message);
    }
  }



  async function getDataProduct() {
    const url = "https://api.escuelajs.co/api/v1/products";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      // console.log(result);
      // Save data result ke state Products
      setProducts(result.slice(0, 4));
      setLoading(false);
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(() => {
    getDataCategories();
    getDataProduct();

  }, []);

  useEffect(()=>{
    if(location.state?.habil){
      setCheckoutSuccess(true);
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  if (loading) {
    return (
      <div className="flex justify-center">
        <Spinner aria-label="default status example" />
        Sedang Mengambil Data
      </div>
    )
  }


  return (

    <div className="px-15">
      
        {checkoutSuccess && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/40">

            <Card className="w-80 p-6 text-center">
              <div className="flex justify-center text-green-500 text-5xl mb-3">
                <FaCheckCircle />
              </div>
              <p className="text-lg font-semibold">
                Berhasil Melakukan Pembayaran
              </p>
              <button
                onClick={() => setCheckoutSuccess(false)}
                className="mt-4 bg-green-500 text-white px-4 py-2 rounded"
              >
                OK
              </button>

            </Card>

          </div>
        )}
      




      <BannerComponent />
      <CardList data={CategoryProduct} type={"category"} />
      <CardList data={products} type={"product"}>
        <div className="justify-between flex my-10">
          <h1 className=" font-bold text-2xl">
            List Product
          </h1>
          <Link to="/moredetail">
            <Button className="bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 text-white hover:bg-gradient-to-br focus:ring-cyan-300 dark:focus:ring-cyan-800">
              More
            </Button>
          </Link>
        </div>
      </CardList>

    </div>
  )
}
