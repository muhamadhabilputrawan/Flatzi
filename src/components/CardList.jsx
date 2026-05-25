import CardCategoryComponent from "./CardCategoryComponent"
import CardProductComponent from "./CardProductComponent"
import ModalComp from "./ModalComp";
import { use, useState } from "react";

export default function CardList({ data, type,children}){
      const [openModal, setOpenModal] = useState(false);
      const [products,setProducts]=useState({});

      function handleClose(){
        setOpenModal(false);

      }

      function handleOpen(item){
        setOpenModal(true);
        // mneyimpan item dr cardproduct ke state biar bisa dikirim ke props componenent modal
        setProducts(item);
        setOpenModal(true);
      }

    return(
        // {/* <div className="flex-end block mx-auto w-75"> */}
        <div className="block mx-auto w-4xl">
            {children}

             {/* pembungkus card sejajar 4 kesamping */}
        <div className="grid grid-cols-4 gap-4 my-15  ">
            {/* dari App dikirim data useState ([]), ke CardCategoryComponent kirim 1 1 yang di loop (item) */}
            
            {
                data.map((item,index) => type == "category" ?  (
                        <CardCategoryComponent item={item} key={index}/>
                ) : (
                    <CardProductComponent item={item} key={index} handleOpen={handleOpen}/>
                ))
            }


        </div>
        <ModalComp openModal={openModal} handleClose={handleClose} item={products}/>

        </div>
    // 
    )
}