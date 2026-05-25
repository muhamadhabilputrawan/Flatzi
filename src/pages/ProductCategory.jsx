import {  Spinner } from "flowbite-react";
import { useEffect, useState } from "react";
// import { useState,useEffect } from "react";
import { useParams } from "react-router-dom"
import CardList from "../components/CardList";
import SearchComponent from "../components/SearchComponent";
import DropdownFilterCategory from "../components/DropdownFIlterCategory";
import PaginationComponent from "../components/PaginationComponent";

export default function ProductCategory(){
const {categoriesId} = useParams(); 
const [products,setProducts]=useState([]);
const [loading,setLoading]=useState(true);
const [searchTitle,setSearchTitle]=useState("");
const [currentPage,setCurrentPage]=useState(1);

const onPageChange = (page) => {
    setCurrentPage(page);
    setLoading(true);
    getProducts();
};

function prosessSort(type){
        // let sortedProducts = products; -> menyalin alamat memori,
        // let sortedProducts = [... products]; -> menyalin isi products.
        let sortedProducts=[... products];
        if(type == 'harga-termurah'){
            // mengurutkan number termurah
            sortedProducts.sort((a,b)=> a.price-b.price);
        }else if(type =='harga-termahal'){
            sortedProducts.sort((a,b)=> b.price-a.price);
        }else if(type =='alfabet-menurun'){
            // mengurutkan string
            sortedProducts.sort((a,b)=> a.title.localeCompare(b.title));
        }else if(type == "alfabet-meningkat"){
            sortedProducts.sort((a,b)=>b.title.localeCompare(a.title));
        }
        // jika menyalin alamt,meskipun nilai diubah dengan sort terdeteksi tidak ada perubahan maka dari itu yang  disalin 
        // isi products nya bukan dari alamat ([... products]) agar setter state membaca sebagai "adanya perubahan data"
        setProducts(sortedProducts);
}

// function processSearch(event){
//     setSearchTitle(event.target.value);
//     setLoading(true);
//     let url="https://api.escuelajs.co/api/v1/products/?categoryId="+ categoriesId + "&title=" + searchTitle;
//     if(searchTitle)
//     getProducts(url);
// }


function processSearch(event){
    setSearchTitle(event.target.value);
    setLoading(true);
    let url="";
    if(searchTitle != ""){
        url ="https://api.escuelajs.co/api/v1/products/?categoryId="+ categoriesId + "&title=" + searchTitle;
    }else{
        url = url ="https://api.escuelajs.co/api/v1/products/?categoryId="+ categoriesId + "&title=" + searchTitle + currentPage;
    }
    getProducts(url);
}

    async function getProducts(url = "https://api.escuelajs.co/api/v1/products/?categoryId="+ categoriesId + "&limit=8" + "&offset=" + currentPage){
        try{
            const response = await fetch(url);
            if(!response.ok){
                throw new Error(`Response Status: ${response.status}`)
            }
            const result = await response.json(); 
            setProducts(result);
            setLoading(false);
        }catch(error){
            console.log(error.message)
        }
            }
    

    useEffect(()=> {
        getProducts();
    }, [])




    return(
        <div className="px-10 py-5">
        <h1 className="text-4xl font-bold">Category {products[0]?.category.name}</h1>
        <div className="flex justify-center gap-4 m-5 ">
            <SearchComponent onKeyUpAction={processSearch} />
            <DropdownFilterCategory onClickAction={prosessSort}/>
        </div>
        {
            loading ? (<div className="flex justify-center mt-5">
                <Spinner aria-label="Default status example"/>
                Sedang Mengambil data ..
            </div>) : <CardList data={products} type={products}/>
        }


        {
        searchTitle == "" ? (
        <div className="my-5">
            <PaginationComponent currentPage={currentPage} onPageChange={onPageChange}/>
        </div>
        ) : ""
        }
       
        </div>
    )
}