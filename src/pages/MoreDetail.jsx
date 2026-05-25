import CardProductComponent from "../components/CardProductComponent"
import { useState,useEffect} from "react"
import { Spinner } from "flowbite-react";
import { Link } from "react-router-dom";
import { Button } from "flowbite-react";
import CardList from "../components/CardList";
import SearchComponent from "../components/SearchComponent";
import { useParams } from "react-router-dom";

export default function MoreDetail(){
    const {categoriesId} = useParams(); 
    const[fullproducts,setFullProducts]= useState([]);
    const[loading,setLoading]=useState(true);
    const [searchTitle,setSearchTitle]=useState("");

    function processSearch(event){
    setSearchTitle(event.target.value);
    setLoading(true);
    let url="https://api.escuelajs.co/api/v1/products/?categoryId="+ categoriesId + "&title=" + searchTitle;
    if(searchTitle)
    fullproducts(url);
}


        async function fulldata() {
  const url = "https://api.escuelajs.co/api/v1/products/?categoryId="+categoriesId;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    // console.log(result);
    // Save data result ke state Products
    setFullProducts(result);
    setLoading(false);
  } catch (error) {
    console.error(error.message);
  }
}

useEffect (() => {
  fulldata();
},[]);



    return(
        <>
        
        <h1 className="font-bold text-2xl m-4 ">List Full Product</h1>
        {/* <div className="m-9"> */}
       
         <Link to="/">
                    <Button className=" w-20 bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 text-white hover:bg-gradient-to-br focus:ring-cyan-300 dark:focus:ring-cyan-800  m-5 ">
                        Back
                    </Button>
                </Link>
                 <div className="flex justify-center gap-4 m-5 ">
          <SearchComponent onKeyUpAction={processSearch}/>
        </div>
         
        {
            // loading ? div.
                <CardList data={fullproducts} type="product" />
                //pake component card list

        }

      
        
        </>
    )
}
//  <div className="px-15 grid grid-cols-4 gap-2">
//             {fullproducts.map((item)=>(
//                 <Card key={item.id} item={item} />
//             ))}
//         </div> kalo pake cardproductcomponenr
   
 {/* </div>       */}
        {/* <div className="px-15 grid grid-cols-4 gap-2"> */}