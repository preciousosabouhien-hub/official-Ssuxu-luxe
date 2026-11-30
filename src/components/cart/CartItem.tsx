"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import type { CartItem as CartItemType } from "@/context/CartContext";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  const { product, variant, selectedOptions, quantity } = item;

  const category =
    product.category?.name || product.hair_type || "Hair";

  const formatPrice = (price: number) =>
    `$${price.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <article className="cart-item">
      <Link
        href={`/products/${product.slug}`}
        className="product-name-link"
      >
        {variant.image_url ? (
          <img
            src={variant.image_url}
            alt={product.name}
            className="cart-item-image"
          />
        ) : (
          <div className="cart-item-image product-image-placeholder">
            Image unavailable
          </div>
        )}
      </Link>

      <div className="cart-item-details">
        <Link
          href={`/products/${product.slug}`}
          className="product-name-link"
        >
          <p className="product-category">{category}</p>
          <h3>{product.name}</h3>
          <p className="cart-item-price">
            {formatPrice(variant.price)}
          </p>
        </Link>

        <div className="cart-product-options">
          <p>
            <strong>Hair Length:</strong>{" "}
            {selectedOptions.length || "Not selected"}
          </p>
          <p>
            <strong>Lace Type:</strong>{" "}
            {selectedOptions.laceType || "Not selected"}
          </p>
          <p>
            <strong>Density:</strong>{" "}
            {selectedOptions.density || "Not selected"}
          </p>
          <p>
            <strong>Color:</strong>{" "}
            {selectedOptions.color || "Not selected"}
          </p>
        </div>

        <div className="quantity-contrl">
          <button
            type="button"
            onClick={() => decreaseQuantity(variant.id)}
            aria-label={`Decrease ${product.name} quantity`}
          >
            −
          </button>

          <span>{quantity}</span>

          <button
            type="button"
            onClick={() => increaseQuantity(variant.id)}
            aria-label={`Increase ${product.name} quantity`}
          >
            +
          </button>
        </div>

        <button
          type="button"
          className="remove-button"
          onClick={() => removeFromCart(variant.id)}
        >
          Remove
        </button>
      </div>

      <p className="cart-line-total">
        {formatPrice(variant.price * quantity)}
      </p>
    </article>
  );
}