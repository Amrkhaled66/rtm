import type { ButtonVariant, ButtonSize } from "@/types/ui.type";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white border-primary hover:bg-transparent hover:text-primary",

  danger:
    "bg-red-600 text-white border-red-600 hover:bg-transparent hover:text-red-600",

  outline:
    "bg-transparent text-primary border-primary hover:bg-primary hover:text-white",

  ghost: "bg-transparent border-transparent text-primary hover:bg-primary/10",

  success:
    "bg-green-600 text-white border-green-600 hover:bg-transparent hover:text-green-600",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-2 py-1 text-sm",
  md: "px-3 py-2 text-base",
  lg: "px-4 py-3 text-lg",
};

export { VARIANT_CLASSES, SIZE_CLASSES };
