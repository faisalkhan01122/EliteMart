import React from "react";
import { Heart, ShoppingCart, Star } from "lucide-react";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 transition-all duration-300 hover:shadow-xl group relative">
      {/* --- Wishlist Button --- */}
      <button className="absolute top-4 right-4 z-10 p-1.5 rounded-full text-gray-400 hover:bg-gray-50 hover:text-[#1b8057] transition-colors">
        <Heart size={20} />
      </button>

      {/* --- Product Image --- */}
      <div className="relative h-48 w-full mb-4 overflow-hidden rounded-xl flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* --- Category Name --- */}
      <span className="text-xs text-gray-400 font-medium mb-1 block">
        {product.category}
      </span>

      {/* --- Weight Options --- */}
      <div className="flex gap-2 mb-3">
        {product.weights.map((w, idx) => (
          <span
            key={idx}
            className="text-[10px] px-2 py-0.5 border border-gray-100 rounded bg-gray-50 text-gray-500 font-bold"
          >
            {w}
          </span>
        ))}
      </div>

      {/* --- Title --- */}
      <h3 className="text-sm font-bold text-[#001524] leading-snug h-10 line-clamp-2 mb-2 group-hover:text-[#1b8057] transition-colors">
        {product.name}
      </h3>

      {/* --- Rating --- */}
      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={12}
            fill={i < Math.floor(product.rating) ? "#FFCC29" : "none"}
            className={
              i < Math.floor(product.rating)
                ? "text-[#FFCC29]"
                : "text-gray-200"
            }
          />
        ))}
        <span className="text-[11px] text-gray-400 ml-1">
          ({product.reviews.toFixed(2)})
        </span>
      </div>

      {/* --- Pricing & Discount --- */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-lg font-extrabold text-[#1b8057]">
          {product.priceRange}
        </span>
        {product.discount && (
          <span className="bg-[#dc2626] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
            -{product.discount}%
          </span>
        )}
      </div>

      {/* --- Stock Status --- */}
      {!product.inStock && (
        <div className="mb-4">
          <span className="bg-[#dc2626] text-white text-[10px] uppercase font-black px-2 py-1 rounded">
            Out of Stock
          </span>
        </div>
      )}

      {/* --- Action Buttons --- */}
      <button
        className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-full font-bold text-sm transition-all duration-300 
        ${
          product.inStock
            ? "bg-[#f4f9f6] text-[#1b8057] hover:bg-[#1b8057] hover:text-white"
            : "bg-[#f4f9f6] text-[#1b8057] hover:opacity-80"
        }`}
      >
        {product.inStock ? (
          <ShoppingCart size={16} />
        ) : (
          <ShoppingCart size={16} />
        )}
        {product.inStock ? "Add To Cart" : "Select Options"}
      </button>
    </div>
  );
};

export default ProductCard;
