import React from "react";

import { useCart } from "../hooks/useCart"

export default function CartButton() {
  const { cart } = useCart()

  return (
    <div className="relative cursor-pointer">
      <span className="text-2xl">🛒</span>
      {cart.length > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
          {cart.length}
        </span>
      )}
    </div>
  )
}
