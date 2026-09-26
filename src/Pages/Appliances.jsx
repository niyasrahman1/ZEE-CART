import React, { useEffect, useState } from 'react'
import CategoriesPage from "../Components/CategoriesPage";


function Appliances({ searchText }) {

  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("https://ecommerce-server-ugba.onrender.com/products?category=appliances")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);


  return (
    <>
      <CategoriesPage

        title="Home Appliances"

        description="Smart and useful appliances designed to make your home life easier."

        products={products}

        searchText={searchText}

      />


    </>
  )
}

export default Appliances
