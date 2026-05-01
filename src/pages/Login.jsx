import React, { useState } from "react";
import LoginInput from "../components/LoginInput";
import LoginBtn from "../components/LoginBtn";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Notify from "../components/Notify";

function Login() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const GuestUser = () => {
    toast.success("welcome Guest User");
    navigate("/");
  };

  const onSubmit = (data) => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (
      savedUser &&
      savedUser.email === data.email &&
      savedUser.password === data.Password
    ) {
      const updatedUser = {
        ...savedUser,
        confirmed: true,
        created_at: new Date().toISOString(),
      };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      toast.success("Logged in seccessfully");
      navigate("/");
    } else {
      toast.error("Password or email is incorrect");
    }
  };
  const onInvalid = (errors) => {
    const fieldNames = Object.keys(errors);
    const firstField = fieldNames[0];
    const message = errors[firstField]?.message || "Error occurred";

    toast.error(message, { icon: () => <Notify /> });
  };

  return (
    <div className="justify-center pt-25! flex">
      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        className="w-96 p-8! bg-base-100 shadow-lg flex flex-col gap-4 rounded-lg "
      >
        <h4 className="font-bold text-center text-3xl">Login</h4>
        <div>
          <p className="py-2! px-1! text-[#394e6a]" htmlFor="">
            Email
          </p>
          <input
            {...register("email", { required: "Eamil is required" })}
            className="outline-none border px-4! h-12! inp input w-80 border-gray-300 rounded-md"
            type="email"
          />
        </div>
        <div>
          <p className="py-2! px-1! text-[#394e6a]" htmlFor="">
            Password
          </p>
          <input
            {...register(
              "Password",

              {
                pattern: /^[0-9]+$/,
                minLength: 8,
                required: "password is required",
              },
            )}
            className="outline-none border px-4! h-12! inp input w-80 border-gray-300 rounded-md"
            type="password"
          />
        </div>
        {/* <LoginInput
          label="Email"
          type={"email"}
        />
        <LoginInput
          label="Password"
          type="password"
        /> */}
        {/* <LoginBtn hover={"#0062d2"} color={"#057aff"} text={"Login"} />
        <LoginBtn hover={"#302581"} color={"#463aa1"} text={"guest user"} /> */}
        <button
          type="submit"
          className={`w-full h-12 text-base-100 rounded-lg uppercase bg-[#057aff] hover:bg-[#0062d2]!`}
        >
          login
        </button>{" "}
        <button
          onClick={GuestUser}
          type="button"
          className={`w-full h-12 text-base-100 rounded-lg uppercase bg-[#463aa1] hover:bg-[#302581]!`}
        >
          guest user
        </button>
        <span className="text-center text-[#394e6a]">
          Not a member yet?{" "}
          <Link className="text-[#057aff] capitalize" to={"/register"}>
            register
          </Link>{" "}
        </span>
      </form>
    </div>
  );
}

export default Login;
