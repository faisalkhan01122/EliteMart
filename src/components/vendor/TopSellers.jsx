import React from "react";
import { Star, ChevronRight } from "lucide-react";

const TopSellers = () => {
  // 1. Mock Data for Mapping (Easily replace with API data later)
  const sellers = [
    {
      id: 1,
      name: "Eleanor Pena",
      rating: 4.5,
      image: "https://randomuser.me/api/portraits/men/1.jpg", // Replace with your strawberry field image
      isFeatured: false,
    },
    {
      id: 2,
      name: "Dianne Russell",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/2.jpg",
      isFeatured: true, // This seller gets the primary green background
    },
    {
      id: 3,
      name: "Michel Richard",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/3.jpg",
      isFeatured: false,
    },
    {
      id: 4,
      name: "Marvin McKinney",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/4.jpg",
      isFeatured: false,
    },
  ];

  return (
    <section className="container mx-auto py-4 font-sans">
      {/* --- Section Header --- */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4 flex-grow">
          <h2 className="text-2xl lg:text-3xl font-extrabold text-[#001524] whitespace-nowrap">
            Top Seller Users
          </h2>
          {/* Decorative Green Line */}
          <div className="h-[2px] bg-gray-100 flex-grow relative">
            <div className="absolute left-0 top-0 h-full w-12 bg-primary"></div>
          </div>
        </div>

        <button className="flex items-center gap-1 text-sm font-bold text-gray-500 hover:text-primbg-primary transition-colors border border-gray-200 px-4 py-2 rounded-md ml-4">
          See More
          <ChevronRight size={16} />
        </button>
      </div>

      {/* --- Sellers Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {sellers.map((seller) => (
          <div
            key={seller.id}
            className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 cursor-pointer 
              ${
                seller.isFeatured
                  ? "bg-primary text-white shadow-lg shadow-green-900/20"
                  : "bg-[#f7f7f7] hover:bg-white hover:shadow-md border border-transparent hover:border-gray-100"
              }`}
          >
            {/* Seller Avatar */}
            <div className="relative w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg border-2 border-white/20">
              <img
                src={seller.image}
                alt={seller.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Seller Info */}
            <div className="flex flex-col">
              {seller.isFeatured && (
                <span className="text-[10px] uppercase font-bold tracking-wider opacity-80 mb-1">
                  Featured
                </span>
              )}
              <h3
                className={`text-lg font-bold leading-tight mb-1 ${
                  seller.isFeatured ? "text-white" : "text-black"
                }`}
              >
                {seller.name}
              </h3>

              {/* Star Rating */}
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={i < Math.floor(seller.rating) ? "#FFCC29" : "none"}
                    className={
                      i < Math.floor(seller.rating)
                        ? "text-secondary"
                        : "text-gray-300"
                    }
                  />
                ))}
                {seller.rating % 1 !== 0 && (
                  <div className="relative w-[14px] h-[14px]">
                    <Star size={14} className="text-gray-300 absolute" />
                    <div className="overflow-hidden w-[50%] absolute">
                      <Star
                        size={14}
                        fill="#FFCC29"
                        className="text-secondary"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopSellers;
