import React from "react";
import { Link } from "react-router";

function Card2({ id, image, price, title, company }) {
  return (
    <div className="justify-between flex h-48 bg-base-100 transition group shadow-xl hover:shadow-2xl box rounded-2xl">
      <div className="flex">
        <div className="pt-4! px-4!">
          <img className={`w-32 h-32 rounded-lg mt-5! transition group-hover:scale-105`} src={image} alt="" />
        </div>
        <div className="py-8! px-4! justify-center">
          <h3 className="text-	info-content w-70 text-[20px] mt-3! ml-3! font-medium">
            {title}
          </h3>
          <p className=" capitalize text-md text-neutral-content ml-3!">
            {company}
          </p>
        </div>
      </div>
      <p className="p-7! text-lg font-medium text-	info-content">
        ${(price / 100).toFixed(2)}
      </p>
    </div>
  );
}

export default Card2;
