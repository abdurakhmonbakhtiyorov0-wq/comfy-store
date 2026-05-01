import React from "react";
import useCartStore from "../store/cartStore";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Notify from "../components/Notify";
import LoginInput from "../components/LoginInput";
import LoginBtn from "../components/LoginBtn";
import { useNavigate } from "react-router";

function Checkout() {
  const cart = useCartStore((state) => state.cart);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    formState: { isSubmitting },
  } = useForm();
  const subtotal = cart.reduce(
    (Total, item) => Total + (item.price / 100) * item.amount,
    0,
  );
  const cartCount = cart.reduce((sum, item) => sum + item.amount, 0);

  const shipping = 5;
  const tax = Number(subtotal * 0.1);
  const total = Number((subtotal + tax + shipping).toFixed(2));
  const createdAt = "2026-04-27T14:35:07.379Z";
  const date = new Date(createdAt);

  const formattedDate = date
    .toLocaleString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      month: "short",
      day: "2-digit",
      year: "numeric",
    })
    .replace(",", " -");

  const existingOrders =
    JSON.parse(localStorage.getItem("placed_orders")) || [];

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    toast.success("Order Placed Successfully");
    const newOrderEntry = {
      id: Date.now(),
      username: data.FirstName,
      adress: data.Adress,
      productAmoun: cartCount,
      cost: total,
      created_at: formattedDate.toLowerCase(),
    };
    const updatedOrders = [...existingOrders, newOrderEntry];
    localStorage.setItem("placed_orders", JSON.stringify(updatedOrders));
    useCartStore.persist.clearStorage();
    navigate("/orders");
  };

  const onInvalid = (errors) => {
    const fieldNames = Object.keys(errors);
    const firstField = fieldNames[0];
    const message = errors[firstField]?.message || "Error occurred";

    toast.error(message, { icon: () => <Notify /> });
  };
  return (
    <div>
      <div className="mx-14! py-20! px-8!">
        <h1 className="text-3xl capitalize font-medium tracking-wider text-	info-content border-b border-base-300 pb-5!">
          {cart.length > 0 ? "place your order" : "Your cart is empty"}
        </h1>
        {cart.length > 0 ? (
          <div className="flex pt-8! items-center justify-between">
            <form
              className="max-w-132 w-full flex flex-col gap-y-4 "
              action=""
              onSubmit={handleSubmit(onSubmit, onInvalid)}
            >
              <h4 className="capitalize font-medium text-xl">
                shipping information
              </h4>
              <LoginInput
                label="FirstName"
                type="text"
                {...register("FirstName", {
                  required: "FirstName is required",
                })}
              />
              <LoginInput
                label="Adress"
                type="text"
                {...register("Adress", { required: "Adress is required" })}
              />
              <LoginBtn
                color={"#057aff"}
                text={"place your order"}
                hover={"#0062d2"}
                type={"submit"}
                disabled={isSubmitting}
              />
            </form>
            <div className="p-8! bg-primary-content rounded-3xl w-full max-w-md flex flex-col gap-2!">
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
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}

export default Checkout;
