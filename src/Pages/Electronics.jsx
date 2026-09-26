import React, { useEffect, useState } from 'react'
import CategoriesPage from "../Components/CategoriesPage";


function Electronics({ searchText }) {

  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("https://ecommerce-server-ugba.onrender.com/products?category=electronics")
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

        title="Electronics"

        description="Discover the latest gadgets and technology for your everyday life."

        products={products}

        searchText={searchText}

      />

    </>
  )
}

export default Electronics
