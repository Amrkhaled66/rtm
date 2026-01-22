import React from "react";
import type { ButtonVariant, ButtonSize } from "@/types/ui.type";
import { SIZE_CLASSES, VARIANT_CLASSES } from "@/constants/buttonClasses";
import { cn } from "@/utils/cn";

interface ButtonProps {
  children?: React.ReactNode;
  className?: string;
  type?: "submit" | "reset" | "button";
  onClick?: () => void;
  disabled?: boolean;
  isLoading?: boolean;

  variant?: ButtonVariant;
  size?: ButtonSize;
}

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */
const Button = ({
  children,
  className,
  type = "button",
  onClick,
  disabled = false,
  isLoading = false,
  variant = "primary",
  size = "md",
}: ButtonProps) => {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-md border font-medium transition-all",
        "disabled:cursor-not-allowed disabled:opacity-50",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
    >
      {isLoading ? (
        <span className="inline-block size-5 animate-spin rounded-full border-2 border-white group-hover:border-primary border-t-transparent" />
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
