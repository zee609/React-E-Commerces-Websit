import React, { useState } from "react";
import SearchFliter from "../components/SearchFliter";
import CategoryCard from "../components/CategoryCard";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

const ProductList = () => {
    const { products } = useCart();
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All")

    const FilterProduct = products.filter((product) => {
        const MatchesProduct =
            product.name.toLowerCase().includes(searchTerm.toLocaleLowerCase())
            || product.description.toLowerCase().includes(searchTerm.toLocaleLowerCase())


        const MatchesCategory = selectedCategory === "All" || product.category === selectedCategory;

        return MatchesCategory && MatchesProduct

    });
    return (
        <>
            <div className="container mx-auto px-4 md:px-8 pt-8">
                <SearchFliter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                <CategoryCard
                    selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}

                />
                <h2 className="font-bold text-2xl text-white p-2 mx-auto md:px-8 pt-4 ">
                    Features personal Gear ({products.length}){" "}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-center items-center">
                    {FilterProduct.map((product, index) => (
                        <ProductCard key={index} product={product} />
                    ))};
                </div>
            </div>
        </>
    );
};

export default ProductList;
