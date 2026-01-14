// import { Link } from "react-router-dom";
// import useCartStore from "../../store/cartStore";
// import useAuthStore from "../../store/authStore";
// import logo from "/elitmarket.jpg";
// export default function Navbar() {
//   const cartCount = useCartStore((s) => s.cart.length);
//   const { user, logout } = useAuthStore();

//   return (
//     <nav className="container mx-auto ">
//       <Link to="/" className="font-bold text-xl">
//         <img src={logo} alt="logo" className="md:w-24 md:h-24 w-10 h-10" />
//       </Link>

//       <div className="flex items-center gap-4">
//         <Link to="/shop">Shop</Link>
//         <Link to="/cart">Cart ({cartCount})</Link>

//         {!user ? (
//           <Link to="/login">Login</Link>
//         ) : (
//           <button onClick={logout} className="text-red-500">
//             Logout
//           </button>
//         )}
//       </div>
//     </nav>
//   );
// }
import React from "react";
import {
  Search,
  User,
  RefreshCw,
  Heart,
  ShoppingBasket,
  Menu,
  ChevronDown,
} from "lucide-react";
import CategoryDropdown from "../CategoryDropdown";

const Navbar = () => {
  return (
    <header className="container mx-auto w-full bg-white py-3 px-4 md:px-4 flex items-center justify-between  font-sans">
      {/* --- LOGO --- */}
      <div className="flex items-center gap-2 flex-shrink-0 cursor-pointer">
        <div className="">
          <div className="relative">
            {/* <ShoppingBasket className="w-7 h-7 text-white" strokeWidth={2.5} /> */}
            <img
              src="/logo.jpg"
              alt="logo"
              className="w-40 h-16  object-cover rounded-full"
              // strokeWidth={2.5}
            />
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-3 h-1.5 border-b-2 border-white rounded-full"></div>
          </div>
        </div>

        {/* <span className="text-3xl font-extrabold text-black tracking-tight">
          Elit Mart
        </span> */}
      </div>

      {/* --- CATEGORIES --- */}

      <CategoryDropdown />
      {/* --- SEARCH BAR --- */}
      <div className="flex-grow mx-8 max-w-3xl">
        <div className="relative flex items-center border border-gray-200 rounded-full overflow-hidden bg-white shadow-sm focus-within:border-secondary">
          <input
            type="text"
            placeholder="Type Your Products ..."
            className="w-full py-3 px-6 text-lg outline-none text-primary placeholder:text-gray-400"
          />
          <button className="bg-secondary hover:bg-primary text-white flex items-center gap-2 px-7 py-3 font-bold text-sm transition-colors mr-0.5 my-0.5 rounded-full">
            Search
            <Search className="w-5 h-5 text-white" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* --- ACTION ICONS --- */}
      <div className="flex items-center gap-4">
        {/* User Account */}
        <div className="p-2.5 bg-accent rounded-full cursor-pointer hover:bg-[#E8F3ED] transition-colors">
          <User className="w-6 h-6 text-primary" strokeWidth={1.5} />
        </div>

        {/* Separator */}
        <div className="h-8 w-[1.5px] bg-gray-100 mx-1"></div>

        {/* Comparison */}
        <div className="relative cursor-pointer group p-1">
          <RefreshCw
            className="w-6 h-6 text-primary group-hover:text-primary transition-transform group-hover:rotate-180 duration-500"
            strokeWidth={1.5}
          />
          <span className="absolute -top-1 -right-1 bg-secondary text-[11px] font-bold min-w-[18px] h-[18px] flex items-center justify-center rounded-full border-2 border-white">
            0
          </span>
        </div>

        {/* Wishlist */}
        <div className="relative cursor-pointer group p-1">
          <Heart
            className="w-6 h-6 text-primary group-hover:text-red-500 transition-colors"
            strokeWidth={1.5}
          />
          <span className="absolute -top-1 -right-1 bg-secondary text-[11px] font-bold min-w-[18px] h-[18px] flex items-center justify-center rounded-full border-2 border-white">
            0
          </span>
        </div>

        {/* Cart */}
        <div className="relative cursor-pointer group p-1">
          <ShoppingBasket
            className="w-6 h-6 text-primary group-hover:text-primary transition-colors"
            strokeWidth={1.5}
          />
          <span className="absolute -top-1 -right-1 bg-secondary text-[11px] font-bold min-w-[18px] h-[18px] flex items-center justify-center rounded-full border-2 border-white">
            3
          </span>
        </div>

        {/* Side Menu */}
        <div className=" cursor-pointer p-1">
          <Menu className="w-8 h-8 text-black" strokeWidth={2} />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
