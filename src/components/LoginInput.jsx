import { forwardRef } from "react";

const LoginInput = forwardRef(({ label, type, ...rest }, ref) => {
  return (
    <div>
      <label className="label" htmlFor="">
        <span className="label-text capitalize py-1!">{label}</span>
      </label>
      <input
        {...rest}
        ref={ref}
        type={type}
        className={`outline-none border px-4! h-12! inp input w-full border-gray-300 rounded-md`}
      />
    </div>
  );
});

export default LoginInput;
