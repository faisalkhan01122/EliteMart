import React from "react";
import {
  Menu,
  ChevronDown,
  Smartphone,
  Cpu,
  Shirt,
  Home,
  Gamepad2,
  Zap,
} from "lucide-react";

const CategoryDropdown = () => {
  // Sample categories with icons
  const categories = [
    { name: "Electronics", icon: <Smartphone size={18} />, count: "120" },
    { name: "Computers", icon: <Cpu size={18} />, count: "85" },
    { name: "Fashion", icon: <Shirt size={18} />, count: "210" },
    { name: "Home & Garden", icon: <Home size={18} />, count: "95" },
    { name: "Video Games", icon: <Gamepad2 size={18} />, count: "45" },
    { name: "Gadgets", icon: <Zap size={18} />, count: "60" },
  ];

  return (
    <div className="relative group">
      {/* --- Main Button --- */}
      <div className="hidden lg:flex items-center gap-3 px-6 py-3 border border-bg rounded-full cursor-pointer hover:border-primary transition-all bg-white shadow-sm hover:shadow-md">
        <Menu className="w-5 h-5 text-primary" />
        <span className="text-[15px] font-bold text-[#001524]">
          All Categories
        </span>
        <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-[#1B8057] group-hover:rotate-180 transition-transform duration-300" />
      </div>

      {/* --- Dropdown Menu --- */}
      {/* opacity-0 to opacity-100 handles the smooth fade in */}
      <div className="absolute top-full left-0 mt-2 w-72 bg-white border border-bg rounded-2xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 overflow-hidden">
        <div className="py-2">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="flex items-center justify-between px-5 py-3.5 hover:bg-accent cursor-pointer group/item transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-base text-gray-500 group-hover/item:text-primary transition-colors">
                  {cat.icon}
                </span>
                <span className="text-base font-medium text-gray-700 group-hover/item:text-black">
                  {cat.name}
                </span>
              </div>

              <span className="text-xs font-bold bg-primary text-bg px-2 py-0.5 rounded-full group-hover/item:bg-[#1B8057] group-hover/item:text-white transition-all">
                {cat.count}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Footer Action */}
        <div className="bg-accent p-3 text-center border-t border-bg">
          <button className="text-xs font-bold text-primary hover:underline">
            View All Categories
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryDropdown;
