"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/types/product";
import { useCart, type ProductOptions } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const firstVariant = product.product_variants?.[0];

  const category =
    product.category?.name || product.hair_type || "Hair";

  const image = firstVariant?.image_url;
  const price = firstVariant?.price ?? 0;

  const isAvailable = Boolean(
    firstVariant &&
      (firstVariant.stock_quantity > 0 || firstVariant.is_preorder)
  );

  const handleAddToCart = () => {
    if (!firstVariant || !isAvailable) return;

    const options: ProductOptions = {
      length: firstVariant.length ?? "",
      laceType: firstVariant.lace_type ?? "",
      density: firstVariant.density ?? "",
      color: firstVariant.color ?? "",
    };

    addToCart(product, firstVariant, options);

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };
 return (
    <article className="product-card">
      <Link href={`/products/${product.slug}`} aria-label={product.name}>
        <div className="product-image">
          {image ? (
            <img src={image} alt={product.name} />
          ) : (
            <div className="product-image-placeholder">
              Image coming soon
            </div>
          )}

          <span className="product-label">{category}</span>
        </div>
      </Link>

      <div className="product-info">
        <div>
          <Link
            href={`/products/${product.slug}`}
            className="product-name-link"
          >
            <h3>{product.name}</h3>
          </Link>

          <p className="product-category">{category}</p>
        </div>

        <p className="product-price">
          {firstVariant ? `$${Number(price).toFixed(2)}` : "Unavailable"}
        </p>
      </div>
            <div className="product-actions">
        <Link
          href={`/products/${product.slug}`}
          className="details-button"
        >
          Product options
        </Link>

        <button
          type="button"
          className="add-button"
          onClick={handleAddToCart}
          disabled={!isAvailable}
        >
          {!firstVariant
            ? "Unavailable"
            : !isAvailable
              ? "Out of Stock"
              : added
                ? "Added to Cart ✓"
                : firstVariant.is_preorder
                  ? "Pre-order Now"
                  : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}