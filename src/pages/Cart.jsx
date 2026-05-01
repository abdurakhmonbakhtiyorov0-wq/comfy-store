import React from "react";
import "react-toastify/dist/ReactToastify.css";
import useCartStore from "../store/cartStore";
import { useFetchProducts } from "../utils/useFetchProduct";
import Loading from "../components/Loading";
import { toast } from "react-toastify";
import { Link } from "react-router";

function Cart() {
  const savedUser = JSON.parse(localStorage.getItem("user"));
  const cart = useCartStore((state) => state.cart);
  const removeCart = useCartStore((state) => state.removeCart);
  const updateCartAmount = useCartStore((state) => state.updateCartAmount);
  const { loading, data } = useFetchProducts(
    `https://strapi-store-server.onrender.com/api/products?`,
  );

  const subtotal = cart.reduce(
    (Total, item) => Total + (item.price / 100) * item.amount,
    0,
  );
  const shipping = 5;
  const tax = Number(subtotal * 0.1);
  const total = Number((subtotal + tax + shipping).toFixed(2));
  if (loading) {
    return <Loading />;
  }
  const notifyRemove = () => {
    toast.error("Item removed from cart", {
      icon: () => (
        <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
      ),
    });
  };
  return (
    <div>
      <div className="mx-14! py-20! px-8!">
        <h1 className="text-3xl  font-medium tracking-wider text-	info-content border-b border-base-300 pb-5!">
          {cart.length > 0 ? "Shopping Cart" : "Your cart is empty"}
        </h1>
        {cart.length > 0 ? (
          <div className="flex pt-8!">
            <div className="flex flex-col">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.color}`}
                  className="mb-12! h-40 flex flex-col gap-y-4 sm:flex-row flex-wrap border-b border-base-300 pb-6! "
                >
                  {}
                  <div className="flex ">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-24 w-24 rounded-lg sm:h-32 sm:w-32 object-cover"
                    />
                    <div className="ml-16! flex flex-col gap-2! w-48">
                      <p className="capitalize font-medium">{item.title}</p>
                      <p className="mt-2 capitalize text-sm text-neutral-content">
                        {item.company}
                      </p>
                      <h1 className="flex mt-3! items-center text-sm gap-2">
                        Color:{" "}
                        <div
                          className="w-4 h-4 mr-2! rounded-full "
                          style={{ backgroundColor: item.color }}
                        ></div>
                      </h1>
                    </div>
                    <div className="ml-8! flex flex-col gap-2!">
                      <h3 className="text-sm">Amount</h3>
                      <select
                        value={item.amount}
                        onChange={(e) =>
                          updateCartAmount(
                            item.id,
                            item.color,
                            Number(e.target.value),
                          )
                        }
                        className="select select-primary select-bordered select-md border outline-none sel w-15  border-gray-200! rounded-md pr-3! pl-3! bg-base-100!"
                        name=""
                        id=""
                      >
                        {Array.from({ length: 20 }, (_, i) => i + 1).map(
                          (num) => {
                            return (
                              <option key={num} value={num}>
                                {num}
                              </option>
                            );
                          },
                        )}
                      </select>
                      <button
                        onClick={() => {
                          removeCart(item.id, item.color);
                          notifyRemove();
                        }}
                        className="text-primary hover:underline cursor-pointer text-sm h-4 w-15"
                      >
                        {" "}
                        remove
                      </button>{" "}
                    </div>
                    <h2 className="font-medium ml-46! text-	info-content">
                      ${(item.price / 100).toFixed(2)}
                    </h2>
                  </div>
                </div>
              ))}{" "}
            </div>
            <div className="pl-4! ml-8!">
              <div className="p-8! bg-primary-content rounded-3xl w-81.25 flex flex-col gap-2!">
                <p className="flex justify-between text-xs border-b border-base-300 pb-2!  text-info-content">
                  Subtotal{" "}
                  <span className="font-medium text-info-content">
                    ${subtotal.toFixed(2)}
                  </span>
                </p>
                <p className="flex justify-between text-xs border-b border-base-300 pb-2!  text-info-content">
                  Shipping{" "}
                  <span className="font-medium text-info-content">
                    ${shipping.toFixed(2)}
                  </span>
                </p>
                <p className="flex justify-between text-xs border-b border-base-300 pb-2!  text-info-content">
                  Tax
                  <span className="font-medium text-info-content">
                    ${tax.toFixed(2)}
                  </span>
                </p>
                <p className="flex justify-between text-sm  mt-4! pb-2!  text-info-content">
                  Order Total
                  <span className="font-medium text-info-content">
                    {total.toFixed(2)}
                  </span>
                </p>
              </div>
              <Link to={savedUser.confirmed ? "/checkout" : "/login"}>
                <button className="mt-8! h-12 w-81.25 uppercase bg-primary text-base-200 rounded-lg btn">
                {savedUser.confirmed ? "proceed to checkout" : "please login"}  
                </button>
            </Link>
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}

export default Cart;
