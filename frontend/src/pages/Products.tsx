import React, { useState, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Filter, Search } from "lucide-react";
import Breadcrumb from "../components/common/Breadcrumb";
import { useProducts } from "../lib/hooks/useProducts";
import type { Product } from "../types";
import ProductCard from "../components/products/ProductCard";
import gsap from "gsap";

const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "";
  const gridRef = useRef<HTMLDivElement>(null);

  // Instantly clean up any incoming URL that has spaces
  useEffect(() => {
    if (selectedCategory && /\s/.test(selectedCategory)) {
      setSearchParams(
        { category: selectedCategory.replace(/\s+/g, "") },
        { replace: true }
      );
    }
  }, [selectedCategory, setSearchParams]);

  const { products, loading: isLoading, error } = useProducts({ published: true });
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (selectedCategory) {
      setFilteredProducts(
        products.filter(
          (product) =>
            product.category.toLowerCase().replace(/\s+/g, "") ===
            selectedCategory.toLowerCase().replace(/\s+/g, "")
        )
      );
    } else {
      setFilteredProducts(products);
    }
  }, [selectedCategory, products]);

  // GSAP Stagger Animation for Grid
  useEffect(() => {
    if (!isLoading && filteredProducts.length > 0 && gridRef.current) {
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0, y: 30, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, stagger: 0.08, duration: 0.6, ease: "power2.out" }
      );
    }
  }, [isLoading, filteredProducts]);

  return (
    <>
      <Breadcrumb />

      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Solar panels"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Products</h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Discover our range of high-quality solar inverters, lithium
            batteries, and energy storage solutions designed for efficiency,
            reliability, and sustainability.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="w-full md:w-auto flex items-center">
              <Filter className="text-gray-500 mr-2" size={20} />
              <select
                value={selectedCategory.replace(/\s+/g, "")}
                onChange={(e) => {
                  const category = e.target.value;
                  if (category) {
                    setSearchParams({ category });
                  } else {
                    setSearchParams({});
                  }
                }}
                className="bg-white border w-full md:w-auto border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              >
                <option value="">All Categories</option>
                <option value="OngridSinglePhase">Ongrid Single Phase</option>
                <option value="OngridThreePhase">Ongrid Three Phase</option>
                <option value="HybridSinglePhase">Hybrid Single Phase</option>
                <option value="HybridThreePhase">Hybrid Three Phase</option>
                <option value="LithiumBatteries">Lithium Batteries</option>
                <option value="InventaHybridSinglePhase">Inventa Hybrid Single Phase</option>
                <option value="InventaHybridThreePhase">Inventa Hybrid Three Phase</option>
                <option value="ESS">ESS</option>
              </select>
            </div>

            <div className="w-full md:w-1/3 relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full bg-white border border-gray-300 rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
            </div>
          ) : error ? (
            <div className="text-center py-16">
              <h3 className="text-2xl font-semibold mb-4">Error loading products</h3>
              <p className="text-gray-600 mb-6">We encountered an error while loading products. Please try again later.</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <h3 className="text-2xl font-semibold mb-4">No products found</h3>
              <p className="text-gray-600 mb-6">We couldn't find any products matching your search criteria.</p>
              <button onClick={() => setSearchParams({})} className="bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-6 rounded-md transition-colors duration-300">
                Clear Filters
              </button>
            </div>
          ) : (
            <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Products;