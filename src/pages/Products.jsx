import React, { useEffect, useState } from "react";
import { useFetchProducts } from "../utils/useFetchProduct";
import { LayoutGrid, Menu } from "lucide-react";
import { Link, NavLink } from "react-router";
import Card from "../components/Card";
import Card2 from "../components/Card2";
import Select from "../components/Select";
import { useForm } from "react-hook-form";

function Products() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [price, setPrice] = useState("a-z");
  const [progress, setProgress] = useState(100000);
  const [show, setShow] = useState(true);
  const [show1, setShow1] = useState(false);
  const [selectCategory, setSelectcategory] = useState("all");
  const [selectcompany, setSelectcompany] = useState("all");
  const [shiping, setShiping] = useState("");
  const { register, handleSubmit, setValue } = useForm();
  const showBtn = () => {
    setShow(true);
    setShow1(false);
  };
  const showBtn1 = () => {
    setShow(false);
    setShow1(true);
  };
  const [activeFilters, setActiveFilters] = useState({
    search: "",
    category: "all",
    company: "all",
    order: "a-z",
    price: 100000,
    shipping: "",
  });
  const { data, loading, meta } = useFetchProducts(
    `https://strapi-store-server.onrender.com/api/products?search=${activeFilters.search}&category=${activeFilters.category}&company=${activeFilters.company}&order=${activeFilters.order}&price=${activeFilters.price}&shipping=${activeFilters.shipping}&page=${page}`,
  );
  const handleReset = () => {
    const defaultFilters = {
      search: "",
      category: "all",
      company: "all",
      order: "a-z",
      price: 100000,
      shiping: "",
    };
    setValue("firstName");
    setSearch("");
    setSelectcategory("all");
    setSelectcompany("all");
    setPrice("a-z");
    setProgress(100000);
    setShiping("");
    setPage(1);
    setActiveFilters(defaultFilters);
  };
  const onSubmit = (data) => {
    setSearch(data.firstName);
    setPage(1);
    setActiveFilters({
      search: search,
      category: selectCategory,
      company: selectcompany,
      order: price,
      price: progress,
      shipping: shiping,
    });
  };
  return (
    <div className="container py-20!">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-base-200 rounded-md px-8! py-4! mb-8!"
        action=""
        method="get"
      >
        <div className="mb-8! items-center flex gap-5">
          <div className="flex flex-col">
            <label
              className="text-[14px] text-[#396e6a] py-2! px-1!"
              htmlFor="search"
            >
              Search Product
            </label>
            <input
              {...register("firstName")}
              className="border input w-61 h-8.25 outline-none border-gray-200 rounded-md px-3! bg-base-100!"
              type="text"
            />
          </div>

          <Select
            label="Select categories"
            meta={meta.categories}
            value={selectCategory}
            handleChange={(value) => setSelectcategory(value)}
          />
          <Select
            label="Select company"
            meta={meta.companies}
            value={selectcompany}
            handleChange={(value) => setSelectcompany(value)}
          />

          <div className="flex flex-col">
            <label
              className="text-[14px] text-[#396e6a] py-2! px-1!"
              htmlFor="search"
            >
              Sort By
            </label>
            <select
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="select select-primary select-bordered select-md border w-61 h-8.25 outline-none sel border-gray-200! rounded-md pr-8! pl-3! bg-base-100!"
            >
              <option value="a-z">a-z</option>
              <option value="z-a">z-a</option>
              <option value="high">high</option>
              <option value="low">low</option>
            </select>
          </div>
        </div>
        <div className="flex gap-5 items-center">
          <div className="w-61">
            <div className="flex w-61 justify-between items-center">
              <label
                className="text-[14px] text-[#396e6a] py-2! px-1!"
                htmlFor="search"
              >
                Select Price
              </label>
              <span className="text-[#396e6a]">
                ${(progress / 100).toFixed(2)}
              </span>
            </div>
            <input
              onChange={(e) => setProgress(e.target.value)}
              type="range"
              min={"0"}
              max={"100000"}
              step={"1000"}
              value={progress}
              className="w-full range-input"
            />
            <div className="w-full flex justify-between px-2!">
              <p className="text-[12px] text-	info-content font-bold">Min : 0</p>
              <p className="text-[12px] text-	info-content font-bold">
                Max : $1,000.00
              </p>
            </div>
          </div>
          <div className="flex justify-center items-center flex-col gap-4 w-58!">
            <p className="text-[14px] text-	info-content ">Free Shiping</p>
            <input
              checked={shiping}
              className="exact-checkbox"
              type="checkbox"
              onChange={(e) => setShiping(e.target.value)}
            />
          </div>
          <div className="flex gap-5">
            <button
              className="text-base-200 btn w-61 h-8 rounded-md bg-primary hover:bg-[#0060ce]"
              type="submit"
            >
              SEARCH
            </button>
            <button
              onClick={handleReset}
              className="text-base-200 btn w-61 h-8 rounded-md bg-[#c149ad]  hover:bg-[#a43e93] "
            >
              RESET
            </button>
          </div>
        </div>
      </form>
      <div className="flex justify-between border-b border-gray-200 pb-6! mb-9!">
        <p className="text-	info-content   font-semibold ">
          {meta.pagination?.total} products
        </p>
        <div className="flex gap-5">
          <button
            className={`${show ? "bg-blue-500 px-2! py-2! rounded-3xl" : " px-2! py-2! rounded-3xl"} transition`}
            onClick={showBtn}
          >
            {" "}
            {show ? <Menu color="#ffff" /> : <Menu />}
          </button>
          <button
            className={`${show1 ? "bg-blue-500 px-2! py-2! rounded-3xl" : " px-2! py-2! rounded-3xl"} transition`}
            onClick={showBtn1}
          >
            {show1 ? <LayoutGrid color="#ffff" /> : <LayoutGrid />}
          </button>{" "}
        </div>
      </div>
      {show && (
        <div className="flex flex-wrap gap-4">
          {data.map((item) => {
            const { image, price, title } = item.attributes;
            return (
              <Link key={item.id} to={`/products/${item.id}`}>
                <Card title={title} image={image} price={price} />
              </Link>
            );
          })}
        </div>
      )}
      {show1 && (
        <div className="flex flex-wrap gap-4">
          {data.map((item) => {
            const { image, price, title, company } = item.attributes;
            return (
              <Link
                to={`/products/${item.id}`}
                key={item.id}
                className="w-full"
              >
                <Card2
                  title={title}
                  price={price}
                  image={image}
                  company={company}
                />
              </Link>
            );
          })}
        </div>
      )}
      <div className=" absolute flex right-28! mt-10!">
        {" "}
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="bg-base-200 hover:bg-base-300 rounded-l-lg py-3! px-4!"
        >
          <p>PREV</p>
        </button>{" "}
        {[...Array(meta.pagination?.pageCount).keys()].map((num) => {
          const pageNumber = num + 1;
          return (
            <button
              key={pageNumber}
              onClick={() => setPage(pageNumber)}
              className={`bg-base-200 hover:bg-base-300 py-3! px-4! ${
                page === pageNumber ? "bg-base-300" : "bg-base-200"
              }`}
            >
              {pageNumber}
            </button>
          );
        })}
        <button
          disabled={page === meta.pagination?.pageCount}
          onClick={() => setPage(page + 1)}
          className="bg-base-200 hover:bg-base-300 rounded-r-lg py-3! px-4!"
        >
          <p>NEXT</p>{" "}
        </button>
      </div>
    </div>
  );
}

export default Products;
