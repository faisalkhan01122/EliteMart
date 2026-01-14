// import React from "react";
// import { MoreVertical } from "lucide-react";

// const CategorySection = () => {
//   // 1. Data Array for Mapping
//   const categories = [
//     { id: 1, name: "Fresh Fruits", count: 8, icon: "🍌" },
//     { id: 2, name: "Desserts", count: 9, icon: "🧁" },
//     { id: 3, name: "Drinks & Juice", count: 6, icon: "🧃" },
//     { id: 4, name: "Fish & Meats", count: 6, icon: "🐟" },
//     { id: 5, name: "Pets & Animals", count: 4, icon: "🥩" },
//     { id: 6, name: "Beverage", count: 8, icon: "🥤" },
//     { id: 7, name: "Toys", count: 3, icon: "🧶" },
//     { id: 8, name: "Vegetables", count: 12, icon: "🥦" },
//   ];

//   return (
//     <div className="w-full bg-white py-6 border-b border-gray-100">
//       {/* 2. Scrollable Container */}
//       <div className="flex items-center gap-8 px-4 md:px-8 overflow-x-auto no-scrollbar scroll-smooth">
//         {categories.map((cat, index) => (
//           <div
//             key={cat.id}
//             className="flex items-center gap-10 flex-shrink-0 group"
//           >
//             {/* Category Item */}
//             <div className="flex items-center gap-4 cursor-pointer">
//               {/* Icon Circle */}
//               <div className="w-16 h-16 rounded-full bg-[#E8F3ED] flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
//                 {/* Note: You can replace these with your <img> tags */}
//                 {cat.icon}
//               </div>

//               {/* Text Info */}
//               <div className="flex flex-col">
//                 <span className="text-[15px] font-bold text-[#001524] whitespace-nowrap group-hover:text-[#1B8057] transition-colors">
//                   {cat.name}
//                 </span>
//                 <span className="text-sm text-gray-400 font-medium">
//                   {cat.count} Products
//                 </span>
//               </div>
//             </div>

//             {/* 3. The Vertical Dots Separator (Don't show for last item) */}
//             {index !== categories.length - 1 && (
//               <MoreVertical className="text-gray-200 w-5 h-5 flex-shrink-0" />
//             )}
//           </div>
//         ))}
//       </div>

//       {/* Optional: CSS to hide scrollbar but keep functionality */}
//       <style jsx>{`
//         .no-scrollbar::-webkit-scrollbar {
//           display: none;
//         }
//         .no-scrollbar {
//           -ms-overflow-style: none;
//           scrollbar-width: none;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default CategorySection;
import React from "react";
import { MoreVertical } from "lucide-react";

const CategorySection = () => {
  // 1. Data Array - Replace 'imagePath' with your actual file paths
  const categories = [
    {
      id: 1,
      name: "Fresh Fruits",
      count: 8,
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/drinks-01.svg",
    },
    {
      id: 2,
      name: "Desserts",
      count: 9,
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/fruits-01.svg",
    },
    {
      id: 3,
      name: "Drinks & Juice",
      count: 6,
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/fruits-01.svg",
    },
    {
      id: 4,
      name: "Fish & Meats",
      count: 6,
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/fruits-01.svg",
    },
    {
      id: 5,
      name: "Pets & Animals",
      count: 4,
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/fruits-01.svg",
    },
    {
      id: 6,
      name: "Beverage",
      count: 8,
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/fruits-01.svg",
    },
    {
      id: 7,
      name: "Toys",
      count: 3,
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/fruits-01.svg",
    },
    {
      id: 3,
      name: "Drinks & Juice",
      count: 6,
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/fruits-01.svg",
    },
    {
      id: 4,
      name: "Fish & Meats",
      count: 6,
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/fruits-01.svg",
    },
    {
      id: 5,
      name: "Pets & Animals",
      count: 4,
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/fruits-01.svg",
    },
    {
      id: 6,
      name: "Beverage",
      count: 8,
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/fruits-01.svg",
    },
    {
      id: 7,
      name: "Toys",
      count: 3,
      img: "https://www.radiustheme.com/demo/wordpress/themes/zilly/wp-content/uploads/2024/01/fruits-01.svg",
    },
  ];

  return (
    <div className="container mx-auto w-full bg-white py-4 border-b border-gray-100">
      {/* 2. Horizontal Scroll Container */}
      <div className="flex items-center gap-4 px-4 md:px-2 overflow-x-auto no-scrollbar scroll-smooth">
        {categories.map((cat, index) => (
          <div key={cat.id} className="flex items-center gap-6 flex-shrink-0">
            {/* Category Card */}
            <div className="flex items-center gap-4 cursor-pointer group">
              {/* Image Container */}
              <div className="w-20 h-20 rounded-full bg-success flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-110">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-12 h-12 object-contain"
                  /* Fallback if image fails to load */
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/40";
                  }}
                />
              </div>

              {/* Category Details */}
              <div className="flex flex-col">
                <span className="text-base font-semibold text-black whitespace-nowrap group-hover:text-primary transition-colors">
                  {cat.name}
                </span>
                <span className="text-sm text-gray-400 font-medium whitespace-nowrap">
                  {cat.count} Products
                </span>
              </div>
            </div>

            {/* 3. Vertical Separator Dots */}
            {index !== categories.length - 1 && (
              <div className="flex items-center ml-4">
                <MoreVertical className="text-gray-200 w-5 h-5 opacity-50" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Tailwind Plugin style for hiding scrollbars */}
      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default CategorySection;
