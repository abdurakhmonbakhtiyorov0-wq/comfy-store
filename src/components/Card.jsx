import React from "react";

function Card({ image, title, price }) {
  return (
    <div className="w-87.75 h-83 bg-base-100 shadow-xl hover:shadow-2xl box rounded-2xl">
      <div className="pt-4! px-4!">
        <img className="w-78 h-48 rounded-2xl" src={image} alt="" />
      </div>
      <div className="p-8! text-center">
        <h3 className="text-	info-content text-[20px] font-medium">{title}</h3>
        <p className="text-[#463aa1]">${(price / 100).toFixed(2)}</p>
      </div>
    </div>
  );
}

export default Card;
