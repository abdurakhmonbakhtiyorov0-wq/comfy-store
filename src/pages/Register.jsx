import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Notify from "../components/Notify";

function Register() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,

    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const newUser = {
      email: data.email,
      password: data.Password,
      username: data.firstName,
      id: 1,
    };
    toast.success("Account created successfully");
    localStorage.setItem("user", JSON.stringify(newUser));
    navigate("/login");
  };
  const onInvalid = (errors) => {
    const fieldNames = Object.keys(errors);
    const firstField = fieldNames[0];
    const message = errors[firstField]?.message || "Error occurred";

    toast.error(message, { icon: () => <Notify /> });
  };

  return (
    <div className="justify-center pt-20! flex">
      {" "}
      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        className="w-96 p-8! bg-base-100 shadow-lg flex flex-col gap-4 rounded-lg "
      >
        <h4 className="font-bold text-center text-3xl">Register</h4>
        <div>
          <p className="py-2! px-1! text-[#394e6a]" htmlFor="">
            Username
          </p>
          <input
            {...register("firstName", { required: "Username is required" })}
            className="outline-none border px-4! h-12! inp input w-80 border-gray-300 rounded-md"
            type="taxt"
          />
        </div>
        <div>
          <p className="py-2! px-1! text-[#394e6a]" htmlFor="">
            Email
          </p>
          <input
            {...register("email", { required: "Email is required" })}
            className="outline-none border px-4! h-12! inp input w-80 border-gray-300 rounded-md"
            type="email"
          />
        </div>
        <div>
          <p className="py-2! px-1! text-[#394e6a]" htmlFor="">
            Password
          </p>
          <input
            {...register("Password", {
              pattern: /^[0-9]+$/,
              minLength: 8,

              required: "password is required",
            })}
            className="outline-none border px-4! h-12! inp input w-80 border-gray-300 rounded-md"
            type="password"
          />
        </div>
        <button
          type="submit"
          className={`w-full h-12 text-base-100 rounded-lg uppercase hover:bg-[#0062d2]! bg-[#0062d2]`}
        >
          Login
        </button>
        {/* <LoginInput label="Username" type={"text"} />
        <LoginInput label="Email" type={"email"} />
        <LoginInput label="Password" type="password" />
        <LoginBtn
          hover={"#0062d2"}
          color={"#057aff"}
          text={"Login"}
          type={"submit"}
        /> */}
        <span className="text-center text-[#394e6a]">
          Already a member?{" "}
          <Link className="text-[#057aff] capitalize" to={"/login"}>
            login
          </Link>{" "}
        </span>
      </form>
    </div>
  );
}

export default Register;
