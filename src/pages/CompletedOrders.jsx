import React from "react";

function CompletedOrders() {
  const finallOrders = JSON.parse(localStorage.getItem("placed_orders"));
  console.log(finallOrders);
  return (
    <div className="flex flex-col">
      {finallOrders?.map((item) => {
        return (
          <div key={item.id} className="flex ">
            <h1 className="py-3! w-full max-w-[320px] text-[#394e6a] text-sm px-4!">
              {item.username}
            </h1>
            <p className=" py-3! w-full max-w-35.5  text-[#394e6a] text-sm px-4!">
              {item.adress}
            </p>
            <p className=" py-3! w-full max-w-34.5  text-[#394e6a] text-sm px-4!">
              {item.productAmoun}
            </p>
            <p className=" py-3! w-full max-w-38.25 text-[#394e6a] text-sm px-4!">
              ${(item.cost).toFixed(2)}
            </p>
            <p className=" py-3! w-full max-w-[320px] text-[#394e6a] text-sm px-4!">
              {item.created_at}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default CompletedOrders;
