import React, { useEffect, useState } from 'react'

import CategoriesPage from "../Components/CategoriesPage";


function Books({ searchText }) {

  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch('https://ecommerce-server-ugba.onrender.com/products?category=books')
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

        title="Books"

        description="Explore books that help you learn, grow and discover new ideas."

        products={products}

        searchText={searchText}

      />


    </>
  )
}

export default Books
