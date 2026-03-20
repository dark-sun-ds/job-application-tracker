import React from "react";

type TailwindClass = string & { __brand?: "tailwind" };

const Button = (props: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: TailwindClass;
  variant?: "primary" | "secondary";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}) => {
  const { children, onClick, variant, disabled, type } = props;

  const baseClasses =
    "flex items-center px-4 py-2 rounded-md cursor-pointer justify-center";
  const variantClasses =
    variant === "primary"
      ? "bg-primary text-white hover:bg-primary/90"
      : "transparent text-primary hover:bg-mist-200";

  return (
    <button
      type={type || "button"}
      className={` ${props.className || ""} ${baseClasses} ${variantClasses} `}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
