import React from 'react'
import ProductCard from './ProductCard'



function CategoriesPage({ title, description, products, searchText = "" }) {

    const filteredProducts = products.filter((product) =>
        (product.title || "").toLowerCase().includes((searchText || "").toLowerCase())
    );

    return (
        <>
            <div className="category-products-page">

                <div className="category-products-container">

                    {/* Header */}

                    <div className="category-products-header">

                        <span className="page-badge">
                            ZEE CART
                        </span>

                        <h1>
                            {title}
                        </h1>

                        <p>
                            {description}
                        </p>

                    </div>


                    {/* Product Count */}

                    <div className="products-top-bar">

                        <span>
                            {filteredProducts.length} Products
                        </span>

                        <button className="sort-button">
                            Sort By ▾
                        </button>

                    </div>


                    {/* Products */}

                    <div className="category-products-grid">

                        {filteredProducts.map((product) => (

                            <ProductCard
                                key={product.id}
                                product={product}
                            />

                        ))}

                    </div>

                </div>

            </div>

        </>
    )
}

export default CategoriesPage
