import React from "react";
import CompletedOrders from "./CompletedOrders";

function Orders() {
  const finallOrders = JSON.parse(localStorage.getItem("placed_orders"));
  return (
    <div>
      <div className="mx-14! py-20! px-8!">
        <h1 className="text-3xl capitalize font-medium tracking-wider text-	info-content border-b border-base-300 pb-5!">
          {finallOrders?.length > 0 ? "your orders" : "Your cart is empty"}
        </h1>
        <p className="mt-8! mb-4!">Total Orders : {finallOrders?.length}</p>
        <div>
          <div className="flex border-b border-base-300">
            <p className="py-3! w-full max-w-[320px] px-4! text-[12px] text-[#394e6a99] font-bold">Name</p>
            <p className="py-3! w-full max-w-35.5  px-4! text-[12px] text-[#394e6a99] font-bold">Address</p>
            <p className="py-3! w-full max-w-34.5  px-4! text-[12px] text-[#394e6a99] font-bold">Products</p>
            <p className="py-3! w-full max-w-38.25 px-4! text-[12px] text-[#394e6a99] font-bold">Cost</p>
            <p className="py-3! w-full max-w-[320px] px-4! text-[12px] text-[#394e6a99] font-bold">Date</p>
          </div>
          <CompletedOrders/>
        </div>
      </div>
    </div>
  );
}

export default Orders;
