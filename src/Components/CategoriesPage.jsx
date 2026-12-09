import React, { useState } from 'react'
import ProductCard from './ProductCard'



function CategoriesPage({ title, description, products, searchText = "" }) {

    const [sortBy, setSortBy] = useState("");

    const filteredProducts = products.filter((product) =>
        (product.title || "").toLowerCase().includes((searchText || "").toLowerCase())
    );

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortBy === "price-low") return Number(a.price) - Number(b.price);
        if (sortBy === "price-high") return Number(b.price) - Number(a.price);
        if (sortBy === "rating") return Number(b.rating || 0) - Number(a.rating || 0);
        if (sortBy === "name") return (a.title || "").localeCompare(b.title || "");
        return 0;
    });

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

                        <select
                            className="sort-button"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            aria-label="Sort products"
                        >
                            <option value="">Sort By</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Rating: High to Low</option>
                            <option value="name">Name: A to Z</option>
                        </select>

                    </div>


                    {/* Products */}

                    <div className="category-products-grid">

                        {sortedProducts.map((product) => (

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
