import React, { useEffect, useState } from "react";
import { useFetchProducts } from "../utils/useFetchProduct";
import { Link, useParams } from "react-router";
import useCartStore from "../store/cartStore";
import Loading from "../components/Loading";
import { ChevronRight, Sun } from "lucide-react";
import { toast } from "react-toastify";

function ProductDetails() {
  const { id } = useParams();
  const { data, loading } = useFetchProducts(
    `https://strapi-store-server.onrender.com/api/products/${id}`,
  );
  const [selectedAmount, setSelectedAmount] = useState(1);
  const [selectedColor, setSelectedColor] = useState("");
  const addToCart = useCartStore((state) => state.addToCart);
  useEffect(() => {
    if (data && data.attributes?.colors?.length) {
      setSelectedColor(data.attributes.colors[0]);
    }
  }, [data]);
  if (loading) {
    return <Loading />;
  }
  const notifyAdd = () => {
    toast.success("Item added to cart", {
      icon: () => (
        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
      ),
    });
  };
  console.log(selectedColor);
  const { title, price, company, colors, description, image } = data.attributes;
  return (
    <div>
      <div className="m-22!">
        <div className="flex py-2! ">
          <Link className="hover:underline text-	info-content" to="/">
            Home
          </Link>
          <ChevronRight className="opacity-[0.4]" strokeWidth={0.5} />
          <Link className="hover:underline text-	info-content" to={"/products"}>
            Products
          </Link>
        </div>
        <div className="mt-6! flex gap-16">
          <img className="w-lg h-96 rounded-lg" src={image} alt="" />
          <div className="h-147">
            <p className="text-3xl font-bold text-	info-content">{title}</p>
            <p className="mt-2! text-base-300 text-xl font-bold">{company}</p>
            <p className="mt-3! text-xl text-	info-content">
              ${(price / 100).toFixed(2)}
            </p>
            <p className="mt-6! leading-8 text-	info-content max-w-lg">
              {description}
            </p>
            <p className="text-md font-medium tracking-wider mt-6!">Colors </p>
            <div className="my-2!">
              {colors.map((color) => {
                return (
                  <button
                    key={color}
                    type="button"
                    className={`w-6 h-6 mr-2! rounded-full border-2 ${color === selectedColor ? " border-primary" : "border-transparent"}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setSelectedColor(color)}
                  ></button>
                );
              })}
            </div>
            <div className="flex flex-col items-start justify-center">
              <label
                className=" px-1! py-2! text-md font-medium tracking-wider"
                htmlFor=""
              >
                Amount
              </label>
              <select
                value={selectedAmount}
                onChange={(e) => setSelectedAmount(Number(e.target.value))}
                className="select sel-blue bg-base-100! select-primary select-bordered select-md h-12 pl-4! pr-10! text-[14px] w-[320px] border border-[#463aa1] rounded-md"
                name=""
                id=""
              >
                {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => {
                  return (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  );
                })}
              </select>
            </div>

            <button
              onClick={() => {
                addToCart({
                  id: data.id,
                  title,
                  price,
                  image,
                  company,
                  description,
                  color: selectedColor,
                  amount: selectedAmount,
                });
                notifyAdd();
              }}
              className="text-[14px] bg-[#463aa1] h-12 w-28.75 text-[#dbd4ed] font-medium mt-10!  rounded-lg"
            >
              ADD TO BAG
            </button>
      
          </div>
        </div>
      </div>
    </div>
  );
}
export default ProductDetails;
