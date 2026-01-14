import React, { useState, useEffect } from "react";
import { Star, Heart } from "lucide-react";

const DealOfTheWeek = () => {
  // --- Timer State ---
  const [timeLeft, setTimeLeft] = useState({
    days: 411,
    hrs: 14,
    mins: 29,
    secs: 18,
  });

  // Simple countdown logic simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        return prev; // For full logic, handle mins/hrs/days rollover here
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // --- Horizontal Product Card Data ---
  const miniProducts = [
    {
      id: 1,
      name: "Delicious Lay's Potato Chips, Classic, 8 oz Bag",
      price: "12.00$",
      oldPrice: "21.00$",
      rating: 4,
      category: "Beverage",
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/veg_3-400x332.png",
    },
    {
      id: 2,
      name: "Gatorade G Zero Sugar Thirst Quencher Sport...",
      price: "6.00$ - 12.00$",
      rating: 5,
      category: "Beverage",
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/veg_3-400x332.png",
    },
    {
      id: 3,
      name: "Simply Lemonade with Strawberry, 52 Fl Oz...",
      price: "15.00$",
      oldPrice: "26.00$",
      rating: 4,
      category: "Beverage",
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/veg_3-400x332.png",
    },
    {
      id: 4,
      name: "SunChips Minis, Garden Salsa Flavored Caniste...",
      price: "22.00$",
      rating: 4,
      category: "Beverage",
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/veg_3-400x332.png",
    },
    {
      id: 5,
      name: "Green Tostitos Bite Size Rounds Party Size",
      price: "14.00$",
      oldPrice: "24.00$",
      rating: 5,
      category: "Beverage",
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/veg_3-400x332.png",
    },
    {
      id: 6,
      name: "Mirinda Orange No Artificial Flavors Soft...",
      price: "14.00$",
      oldPrice: "26.00$",
      rating: 5,
      category: "Beverage",
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/veg_3-400x332.png",
    },
  ];

  return (
    <section className="container mx-auto  py-4 font-sans">
      <div className="border-[3px] border-danger rounded-[2rem] p-4 lg:p-6 bg-warning">
        {/* --- Header Section --- */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h2 className="text-3xl font-extrabold text-black">
            Deal Of The Week
          </h2>

          {/* Countdown Timer */}
          <div className="flex gap-2">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hrs", value: timeLeft.hrs },
              { label: "Mins", value: timeLeft.mins },
              { label: "Secs", value: timeLeft.secs },
            ].map((unit, i) => (
              <div
                key={i}
                className="flex flex-col items-center bg-danger text-white rounded-lg p-2 min-w-[55px]"
              >
                <span className="text-xl font-black leading-none">
                  {unit.value}
                </span>
                <span className="text-[10px] uppercase font-bold opacity-80">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* --- Content Grid --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 bg-lightgreen p-6 rounded-2xl">
          {/* 1. Left Feature Banner (Person with Bag) */}
          <div className="lg:col-span-3 hidden lg:flex items-end justify-center relative overflow-hidden rounded-3xl">
            {/* Replace with your specific image asset */}
            <img
              src="https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/12/deal-women.png"
              alt="Promo"
              className="w-full h-full object-fill object-center"
            />
          </div>

          {/* 2. Middle Large Product Card */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-4 border border-white shadow-sm hover:shadow-md transition-shadow relative">
            <button className="absolute top-6 right-6 text-gray-300 hover:text-primary transition-colors">
              <Heart size={24} />
            </button>
            <span className="text-sm text-gray-400 font-medium mb-4 block">
              Vegetables
            </span>
            <div className="aspect-square flex items-center justify-center mb-6">
              <img
                src="https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2023/11/veg_3-400x332.png"
                alt="Main Product"
                className="w-full object-contain"
              />
            </div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl font-black text-black">
                30.00$ – 38.00$
              </span>
              <span className="bg-dangborder-danger text-white text-xs font-bold px-2 py-1 rounded">
                -16%
              </span>
            </div>
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  fill="#FFCC29"
                  className="text-[#FFCC29]"
                />
              ))}
              <span className="text-xs text-gray-400 font-bold ml-1">
                (5.00)
              </span>
            </div>
            <h3 className="text-lg font-bold text-gray-800 leading-tight">
              Russet Idaho Potatoes Fresh Premium Fruit and Produce Vegetables,
              4 pound case
            </h3>
          </div>

          {/* 3. Right Mini Products Grid (2 columns) */}
          <div className="lg:col-span-5 grid grid-cols-1 md:grid-cols-2 gap-3">
            {miniProducts.map((item) => (
              <div
                key={item.id}
                className="bg-white p-2 rounded-2xl flex items-center gap-4 border border-white hover:border-gray-100 transition-all hover:shadow-sm"
              >
                <div className="w-24 h-24 flex-shrink-0 bg-white rounded-xl p-0">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex flex-col relative flex-grow">
                  <button className="absolute -top-1 right-0 text-gray-300 hover:text-primary">
                    <Heart size={16} />
                  </button>
                  <span className="text-[10px] text-gray-400 font-bold uppercase mb-1">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-black text-black">
                      {item.price}
                    </span>
                    {item.oldPrice && (
                      <span className="text-[10px] text-gray-400 line-through font-bold">
                        {item.oldPrice}
                      </span>
                    )}
                  </div>
                  <h4 className="text-[13px] font-bold text-gray-700 leading-tight line-clamp-2 mb-2">
                    {item.name}
                  </h4>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={10}
                        fill={i < item.rating ? "#FFCC29" : "none"}
                        className={
                          i < item.rating ? "text-[#FFCC29]" : "text-gray-200"
                        }
                      />
                    ))}
                    <span className="text-[10px] text-gray-400 font-bold ml-1">
                      ({item.rating.toFixed(2)})
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DealOfTheWeek;
