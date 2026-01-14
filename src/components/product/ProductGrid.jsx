import React from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "./ProductCard";

const ProductGrid = () => {
  // --- MOCK DATA FOR API PREP ---
  const productData = [
    {
      id: 1,
      category: "Vegetables",
      name: "Russet Idaho Potatoes Fresh Premium Fruit and Produc...",
      weights: ["100gm", "500gm"],
      priceRange: "30.00$ - 38.00$",
      discount: 16,
      rating: 5,
      reviews: 5.0,
      inStock: true,
      image:
        "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/veg_3.png",
    },
    {
      id: 2,
      category: "Desserts",
      name: "Aptamil Gold+ ProNutra Biotik Stage 1 Infant...",
      weights: ["100gm", "375ml"],
      priceRange: "25.00$ - 30.00$",
      discount: 44,
      rating: 5,
      reviews: 5.0,
      inStock: true,
      image:
        "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/veg_3.png",
    },
    {
      id: 3,
      category: "Vegetables",
      name: "Whole Foods Market, Organic Trimmed Green...",
      weights: ["100gm", "500gm"],
      priceRange: "3.00$ - 8.00$",
      discount: null,
      rating: 5,
      reviews: 5.0,
      inStock: false,
      image:
        "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/veg_3.png",
    },
    {
      id: 3,
      category: "Vegetables",
      name: "Whole Foods Market, Organic Trimmed Green...",
      weights: ["100gm", "500gm"],
      priceRange: "3.00$ - 8.00$",
      discount: null,
      rating: 5,
      reviews: 5.0,
      inStock: false,
      image:
        "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/veg_3.png",
    },
    {
      id: 3,
      category: "Vegetables",
      name: "Whole Foods Market, Organic Trimmed Green...",
      weights: ["100gm", "500gm"],
      priceRange: "3.00$ - 8.00$",
      discount: null,
      rating: 5,
      reviews: 5.0,
      inStock: false,
      image:
        "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/veg_3.png",
    },
    {
      id: 3,
      category: "Vegetables",
      name: "Whole Foods Market, Organic Trimmed Green...",
      weights: ["100gm", "500gm"],
      priceRange: "3.00$ - 8.00$",
      discount: null,
      rating: 5,
      reviews: 5.0,
      inStock: false,
      image:
        "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/veg_3.png",
    },
  
    // Add more items here...
  ];

  return (
    <section className="container mx-auto  py-4 font-sans">
      {/* --- Section Header --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <h2 className="text-2xl lg:text-3xl font-extrabold text-[#001524]">
          Featured Products
        </h2>

        <div className="flex items-center gap-6">
          {/* Tabs */}
          <div className="flex items-center gap-4 text-sm md:text-xl font-semibold text-gray-500">
            <button className="text-primary border-b-2 border-primtext-primary pb-1">
              All
            </button>
            <button className="hover:text-primary transition-colors">
              Desserts
            </button>
            <button className="hover:text-primary transition-colors">
              Vegetables
            </button>
            <button className="hover:text-primary transition-colors">
              Fresh Fruits
            </button>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-2 border-l border-gray-100 pl-6">
            <button className="p-1.5 border border-gray-200 rounded text-gray-400 hover:bg-primtext-primary hover:text-white transition-all">
              <ChevronLeft size={18} />
            </button>
            <button className="p-1.5 border border-gray-200 rounded text-gray-400 hover:bg-primtext-primary hover:text-white transition-all">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* --- Product Grid --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-5">
        {productData.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
