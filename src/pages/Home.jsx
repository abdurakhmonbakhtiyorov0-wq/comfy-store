import React, { useEffect, useState } from "react";
import { useFetchProducts } from "../utils/useFetchProduct";
import { Link } from "react-router";

function Home() {
  const [featuredProject, setFeaturedProject] = useState([]);
  const [error, setError] = useState(null);

  const { data, loading } = useFetchProducts(
    "https://strapi-store-server.onrender.com/api/products?featured=true",
  );

  return (
    <div>
      <div className="container">
        <div className="py-20!  ">
          <div className="flex justify-between items-center">
            <div className="max-w-124">
              <h1 className=" text-[60px] leading-none mb-8! font-bold  ">
                We are changing the way people shop
              </h1>
              <p className="text-[18px]">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Tempore repellat explicabo enim soluta temporibus asperiores aut
                obcaecati perferendis porro nobis.
              </p>
              <Link to={"/products"}>
              <button className="w-34.25 h-12 btn bg-primary mt-10! text-base-300 rounded-lg hover:bg-[#0064d6]">
                OUR PRODUCT
              </button></Link>
            </div>
            <div>
              <div className="carousel carousel-center bg-neutral rounded-box max-w-md space-x-4 p-4">
                <div className="carousel-item border-16 border-r-0 w-[320px] h-112">
                  <img
                    src="https://react-vite-comfy-store-v2.netlify.app/assets/hero1-deae5a1f.webp"
                    className="rounded-box w-full h-full"
                  />
                </div>
                <div className="carousel-item  border-16 border-r-0  w-[320px] h-112">
                  <img
                    src="	https://react-vite-comfy-store-v2.netlify.app/assets/hero2-2271e3ad.webp"
                    className="rounded-box"
                  />
                </div>
                <div className="carousel-item  border-16 border-r-0  w-[320px] h-112 ">
                  <img
                    src="	https://react-vite-comfy-store-v2.netlify.app/assets/hero3-a83f0357.webp"
                    className="rounded-box"
                  />
                </div>
                <div className="carousel-item  border-16 w-[320px] h-112 ">
                  <img
                    src="https://react-vite-comfy-store-v2.netlify.app/assets/hero4-4b9de90e.webp"
                    className="rounded-box"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-24!">
          <div className="border-b border-base-300 pb-5! mb-10!">
            <h1 className="text-3xl font-medium text-	info-content capitalize">
              featured products
            </h1>
          </div>
          <div className="flex flex-wrap gap-4">
            {data.map((item) => {
              const { image, price,title } = item.attributes;
              return (
                <Link key={item.id} to={`/products/${item.id}`}>
                  <div className="w-87.75 h-83 bg-base-100 shadow-xl hover:shadow-2xl box rounded-2xl">
                    <div className="pt-4! px-4!">
                      <img
                        className="w-78 h-48 rounded-2xl"
                        src={image}
                        alt=""
                      />
                    </div>
                    <div className="p-8! text-center">
                      <h3 className=" text-[20px] font-medium">
                        {title}
                      </h3>
                      <p className="text-[#463aa1]">
                        {(price / 100).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
