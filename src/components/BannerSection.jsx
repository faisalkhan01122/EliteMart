import React from "react";
import { ArrowRight } from "lucide-react";

const BannerSection = () => {
  const banners = [
    {
      id: 1,
      gridClass: "lg:col-span-3 lg:row-span-2 h-[450px]", // Height increased for the big banner
      subtitle: "Exclusive Offer",
      title: "Fresh Vegetables & Fruits",
      desc: "Get up to 30% off on your first order",
      buttonText: "Shop Now",
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/home_01_sl_1.jpg",
      accentText: "text-[#1b8057]",
    },
    {
      id: 2,
      gridClass: "lg:col-span-2 lg:row-span-1 h-[215px]",
      subtitle: "Best Seller",
      title: "Organic Fruit Juice",
      desc: "100% Pure Natural",
      buttonText: "Order Now",
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/home_01_sl_2.jpg",
      accentText: "text-[#e6b71a]",
    },
    {
      id: 3,
      gridClass: "lg:col-span-2 lg:row-span-1 h-[200px]",
      subtitle: "New Arrival",
      title: "Fresh Seafood",
      desc: "Daily Fresh Catch",
      buttonText: "Shop Now",
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
      accentText: "text-[#1b8057]",
    },
    // {
    //   id: 3,
    //   gridClass: "lg:col-span-1 lg:row-span-1 h-[200px]",
    //   subtitle: "New Arrival",
    //   title: "Fresh Seafood",
    //   desc: "Daily Fresh Catch",
    //   buttonText: "Shop Now",
    //   img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/home_01_sl_3.jpg",
    //   accentText: "text-[#1b8057]",
    // },
  ];

  return (
    <section className="container mx-auto py-4 font-sans">
      {/* Grid: 5 Columns total, 2 Rows */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-2">
        {banners.map((banner) => (
          <div
            key={banner.id}
            className={`relative rounded-[1.5rem] overflow-hidden group cursor-pointer ${banner.gridClass}`}
          >
            {/* 1. BACKGROUND IMAGE - Positioned behind everything */}
            <div className="absolute inset-0 z-0">
              <img
                src={banner.img}
                alt={banner.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              {/* Optional: Darken overlay if text is hard to read */}
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
            </div>

            {/* 2. CONTENT CONTAINER - Floating over the image */}
            <div className="relative z-10 h-full flex flex-col justify-center p-8 lg:p-10 w-full lg:w-[70%]">
              <span
                className={`text-xs lg:text-xl font-bold uppercase tracking-widest mb-2 block ${banner.accentText}`}
              >
                {banner.subtitle}
              </span>

              <h2
                className={`font-extrabold text-[#001524] leading-[1.2] mb-3 
                ${
                  banner.id === 1
                    ? "text-xl lg:text-5xl"
                    : "text-xl lg:text-2xl"
                }`}
              >
                {banner.title}
              </h2>

              <p className="text-gray-600 text-base lg:text-xl font-medium mb-6">
                {banner.desc}
              </p>

              <div>
                <button className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-bold text-xs lg:text-sm transition-all duration-300 hover:bg-[#e6b71a] hover:shadow-xl">
                  {banner.buttonText}
                  <ArrowRight size={16} strokeWidth={3} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BannerSection;
