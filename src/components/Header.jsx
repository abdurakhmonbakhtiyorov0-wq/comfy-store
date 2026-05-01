import React, { use, useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useNavigation } from "react-router";
import { faMoon } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Moon, ShoppingCart, Sun } from "lucide-react";
import useCartStore from "../store/cartStore";

function Header() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(localStorage.getItem("theme"));

  const CangeTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);
  
  const cart = useCartStore((state) => state.cart);
  const cartCount = cart.reduce((sum, item) => sum + item.amount, 0);

  const savedUser = JSON.parse(localStorage.getItem("user"));

  const isAuth = savedUser && savedUser.confirmed === true;

  const handleLogout = () => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser) {
      const LogoutUser = { ...savedUser, confirmed: false };
      localStorage.setItem("user", JSON.stringify(LogoutUser));
    }
    localStorage.removeItem("placed_orders")
    useCartStore.persist.clearStorage();
    navigate("/");
  };
  return (
    <div>
      <div className=" py-1.75!  bg-info-content text-base-300 flex justify-end text-[14px]">
        <div className="container  flex gap-6 justify-end text-[14px]">
          {isAuth ? (
            <div className="flex gap-6">
              {`Hello, ${savedUser.username}`}
              <button
                onClick={handleLogout}
                className="btn btn-xs btn-outline btn-primary p-2! uppercase rounded-lg"
              >
                log out
              </button>
            </div>
          ) : (
            <div className="flex gap-6">
              <Link to={"/login"} className="hover:underline cursor-pointer">
                Sign in / Guest
              </Link>
              <Link to={"/register"} className="hover:underline cursor-pointer">
                Create Account
              </Link>
            </div>
          )}
        </div>
      </div>
      <header className="container flex items-center justify-between py-2! bg-base-200">
        <Link to={"/"}>
          {" "}
          <div className="w-13 h-12 bg-primary rounded-lg text-3xl justify-center items-center flex font-semibold text-base-200">
            C
          </div>
        </Link>
        <nav className="flex">
          <NavLink className="px-4! py-2! text-content text-[14px] " to="/">
            Home
          </NavLink>
          <NavLink className="px-4! py-2! text-content text-[14px]" to="/about">
            About
          </NavLink>
          <NavLink
            className="px-4! py-2! text-content text-[14px]"
            to="/products"
          >
            Products
          </NavLink>
          <NavLink className="px-4! py-2! text-content text-[14px]" to="/cart">
            Cart
          </NavLink>
          {isAuth && (
            <div className="flex">
              <NavLink
                className="px-4! py-2! text-content text-[14px]"
                to="/checkout"
              >
                Checkout
              </NavLink>
              <NavLink
                className="px-4! py-2! text-content text-[14px]"
                to="/orders"
              >
                Orders
              </NavLink>
            </div>
          )}
        </nav>
        <div className="flex gap-4 items-center">
          <button onClick={CangeTheme}>
            {theme === "light" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <Link to={"/cart"}>
            <ShoppingCart />
          </Link>{" "}
          <div className="px-1.75! text-[12px] absolute right-19 top-12 bg-primary text-white w-5 h-4 rounded-3xl flex justify-center items-center">
            {cartCount}
          </div>
        </div>
      </header>
    </div>
  );
}

export default Header;
