import React from "react";
import { ChevronDown, Percent, PhoneCall } from "lucide-react";

const Header = () => {
  // Navigation data structure
  const navLinks = [
    { name: "Home", hasDropdown: true, active: true },
    { name: "Pages", hasDropdown: true },
    { name: "Shop", hasDropdown: true },
    { name: "Vendor", hasDropdown: true },
    { name: "Elements", hasDropdown: true },
    { name: "Blog", hasDropdown: true },
    { name: "Contact", hasDropdown: false },
  ];

  // Sample dropdown items
  const dropdownItems = [
    "New Arrivals",
    "Best Sellers",
    "Trending",
    "Special Offers",
  ];

  return (
    <nav className="container mx-auto w-full bg-muted border-b border-gray-100 flex items-center justify-between px-4 lg:px-8 lg:py-4 lg:my-5 shadow-sm">
      {/* 1. Left Side: Mapping Navigation Links */}
      <div className="flex items-center gap-1">
        {navLinks.map((link, index) => (
          <div key={index} className="relative group py-5 px-3">
            <button
              className={`flex items-center gap-2 text-base font-semibold transition-colors cursor-pointer
              ${
                link.active ? "text-primary" : "text-black hover:text-primary"
              }`}
            >
              {link.name}
              {link.hasDropdown && (
                <ChevronDown className="w-4 h-4 text-gray-400 group-hover:rotate-180 transition-transform duration-300" />
              )}
            </button>

            {/* Active Indicator Line */}
            {link.active && (
              <div className="absolute bottom-0 left-3 right-3 h-[3px] bg-primary rounded-t-full" />
            )}

            {/* Dropdown Menu - Shown on Hover */}
            {link.hasDropdown && (
              <div
                className="absolute top-full left-0 w-48 bg-white border border-gray-100 shadow-xl rounded-lg py-2 
                opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 
                transition-all duration-200 z-50"
              >
                {dropdownItems.map((item, i) => (
                  <a
                    key={i}
                    href="#"
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[#F4F9F6] hover:text-primary font-medium"
                  >
                    {item}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 2. Right Side: Weekly Discount & Hotline */}
      <div className="flex items-center gap-8">
        {/* Weekly Discount */}
        <div className="hidden xl:flex items-center gap-2 cursor-pointer group">
          <div className="p-1.5 rounded-full border border-gray-200 group-hover:border-primtext-primary group-hover:bg-[#F4F9F6] transition-colors">
            <Percent className="w-4 h-4 text-primary" />
          </div>
          <span className="text-[15px] font-bold text-[#001524]">
            Weekly Discount!
          </span>
        </div>

        {/* Hotline Section */}
        <div className="relative flex items-center bg-danger text-white py-5 px-6 rounded-l-[50px] ml-4 overflow-hidden">
          {/* Angled Divider Effect */}
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-danger -translate-x-6 skew-x-[-10deg]" />

          <div className="flex items-center gap-3 z-10">
            <PhoneCall className="w-5 h-5 animate-pulse" />
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold opacity-90 leading-none">
                Hotline Number
              </span>
              <span className="text-sm font-extrabold tracking-wide">
                +9888-256-666
              </span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
