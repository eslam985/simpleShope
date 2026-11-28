import useShop from "../../hooks/useShop";

import { ShoppingCart } from "lucide-react";
import { NavLink, useLocation } from "react-router";
import SearchComp from "../SearchComp";

function Header() {
  const { handleSearch, text, handleModel, cartCount } = useShop();
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  return (
    <header className="flex flex-row-reverse flex-wrap items-center justify-between gap-2 bg-[#003462] p-2 md:p-4">
      {/* left */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={() => handleModel(true)}
          className="cursor-pointer rounded-full border border-[#005cad] bg-[#014a8a] px-3 py-1 text-xs text-white shadow md:text-base md:hover:bg-[#014a8a9e]"
        >
          Add Item
        </button>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "text-lg font-bold text-[#00aeff]" : "text-[#9d9d9d]"
          }
        >
          <span className="cursor-pointer">About</span>
        </NavLink>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-lg font-bold text-[#00aeff]" : "text-[#9d9d9d]"
          }
        >
          <span className="cursor-pointer">Home</span>
        </NavLink>

        <NavLink to="/">
          <h1 className="cursor-pointer text-2xl text-white md:text-3xl">
            Shop
          </h1>
        </NavLink>
      </div>

      {/* right */}
      <div className="flex items-center justify-between gap-2">
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            `flex cursor-pointer items-center justify-between gap-2 rounded-full border px-4 py-2 text-sm transition-colors md:text-base ${
              isActive
                ? "border-[#00aeff] bg-[#0088ff] text-white shadow-md"
                : "border-[#003462] bg-[#001425] text-[#00aeff] hover:border-[#0088ff]"
            }`
          }
        >
          <div className="flex items-center gap-1.5 font-medium">
            <span>{cartCount === 1 ? "item" : "items"}</span>
            <span className="rounded-full bg-[#003462] px-2 py-0.5 text-xs text-white">
              {cartCount}
            </span>
          </div>
          <ShoppingCart className="h-5 w-5" />
        </NavLink>

        {isHomePage && <SearchComp handleSearch={handleSearch} text={text} />}
      </div>
    </header>
  );
}

export default Header;
