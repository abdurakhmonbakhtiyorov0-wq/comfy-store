import React from "react";

function Select({ meta, handleChange, label, value }) {
  const handleSelectedCategory = (event) => {
    handleChange(event.target.value);
  };
  return (
    <div className=" flex flex-col">
      <label className="py-2! text-[14px] text-[#396e6a]">{label}</label>

      <select
        value={value}
        className=" bg-base-100! w-61 h-8.25 sel select border-gray-200! "
        onChange={handleSelectedCategory}
        name=""
        id=""
      >
        {meta &&
          meta.map((item) => {
            return (
              <option value={`${item}`} key={item}>
                {item}
              </option>
            );
          })}
      </select>
    </div>
  );
}

export default Select;
