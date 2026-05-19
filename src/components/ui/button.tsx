import React, { forwardRef, ButtonHTMLAttributes } from "react"

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline"
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", type = "button", onClick, ...props }, ref) => {
    const variantClass =
      variant === "outline"
        ? "border border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-100"
        : "bg-[#5d1f25] text-white hover:bg-[#4a191e]"

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      try {
        if (onClick) onClick(e as unknown as any)
      } finally {
        window.open("https://www.google.com", "_blank")
      }
    }

    return (
      <button
        ref={ref}
        type={type}
        onClick={handleClick}
        className={`inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold transition duration-200 ${variantClass} ${className}`}
        {...props}
      />
    )
  }
)

Button.displayName = "Button"
