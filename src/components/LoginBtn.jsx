import React from "react";

function LoginBtn({ color, text, hover, type, disabled }) {
  const currentColor = disabled ? "#f0f2f5" : color; // Светло-серый при загрузке

  return (
    <button
      type={type}
      disabled={disabled}
      className="w-full h-12 rounded-lg btn uppercase transition-all flex items-center text-white justify-center gap-2 disabled:cursor-not-allowed disabled:text-gray-400"
      style={{ backgroundColor: currentColor }}
      onMouseEnter={(e) => {
        if (!disabled) e.currentTarget.style.backgroundColor = hover;
      }}
      onMouseLeave={(e) => {
        if (!disabled) e.currentTarget.style.backgroundColor = currentColor;
      }}
    >
      {disabled ? (
        <>
          <span className="loading loading-spinner loading-sm"></span>
          sending...
        </>
      ) : (
        text
      )}
    </button>
  );
}

export default LoginBtn;
