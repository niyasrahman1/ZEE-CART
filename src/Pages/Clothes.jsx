import React, { useEffect, useState } from 'react'
import CategoriesPage from "../Components/CategoriesPage";



function Clothes({ searchText }) {

  const [products, setProducts] = useState([])

 
 useEffect(() => {
     fetch('https://ecommerce-server-ugba.onrender.com/products?category=clothes')
       .then((response) => response.json())
       .then((data) => {
         setProducts(data);
       })
       .catch((error) => {
         console.log(error);
 
       })
   }, [])



return (
  <>
    <CategoriesPage

      title="Clothes"

      description="Find comfortable and stylish clothing for every occasion."

      products={products}

        searchText={searchText}

    />

  </>
)
}

export default Clothes
