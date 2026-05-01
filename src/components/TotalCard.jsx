import React, { useState } from "react";
import useCartStore from "../store/cartStore";
import Loading from "./Loading";
import { useFetchProducts } from "../utils/useFetchProduct";

function TotalCard() {


  return (
    <div>
      {cart.map((item) => {
        const { id, attributes, amount } = item;
        const { title, company, image, price } = attributes;
        return (
          <div
            key={id}
            className="mb-12! h-40 flex flex-col gap-y-4 sm:flex-row flex-wrap border-b border-base-300 pb-6! "
          >
            {}
            <div className="flex ">
              <img
                src={image}
                alt=""
                className="h-24 w-24 rounded-lg sm:h-32 sm:w-32 object-cover"
              />
              <div className="ml-16! flex flex-col gap-2! w-48">
                <p className="capitalize font-medium">{title}</p>
                <p className="mt-2 capitalize text-sm text-neutral-content">
                  {company}
                </p>
                <h1 className="flex mt-3! items-center text-sm gap-2">
                  Color:{" "}
                  <div className="w-4 h-4 mr-2! rounded-full bg-green-500"></div>
                </h1>
              </div>
              <div className="ml-8! flex flex-col gap-2!">
                <h3 className="text-sm">Amount</h3>
                <select
       
                value={amount}
                  className="select select-primary select-bordered select-md border outline-none sel w-15  border-gray-200! rounded-md pr-3! pl-3! bg-base-100!"
                  name=""
                  id=""
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                  <option value="6">6</option>
                </select>
                <span className="text-primary hover:underline cursor-pointer text-sm">
                  remove
                </span>
              </div>
              <h2 className="font-medium ml-46! text-	info-content">
                ${(price / 100).toFixed(2)}
              </h2>
            </div>
          </div>
        );
      })}{" "}
    </div>
  );
}

export default TotalCard;
