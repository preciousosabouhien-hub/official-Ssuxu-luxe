"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Product } from "@/types/product";
import { useCart, type ProductOptions } from "@/context/CartContext";
import ScrollReveal from "./scrollReveal";

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({
  product,
}: ProductDetailsProps) {
  const { addToCart } = useCart();

  const variants = (product.product_variants ?? []).filter(
    (variant) => variant.is_active
  );

  const [selectedVariantId, setSelectedVariantId] = useState(
    variants[0]?.id ?? ""
  );

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // Reset selection when the displayed product changes
  useEffect(() => {
    setSelectedVariantId(variants[0]?.id ?? "");
    setQuantity(1);
    setAdded(false);
  }, [product.id]);

  const selectedVariant =
    variants.find((variant) => variant.id === selectedVariantId) ??
    variants[0];

  const productImage = selectedVariant?.image_url;

  const isPreorder = selectedVariant?.is_preorder === true;

  const isAvailable = Boolean(
    selectedVariant &&
      (selectedVariant.stock_quantity > 0 || isPreorder)
  );

  const hasEnoughStock = Boolean(
    selectedVariant &&
      (isPreorder || selectedVariant.stock_quantity >= quantity)
  );

  const availabilityText = !selectedVariant
    ? "Unavailable"
    : isPreorder
      ? "Available for Pre-order"
      : selectedVariant.stock_quantity > 0
        ? "In Stock"
        : "Out of Stock";

  const selectedOptions: ProductOptions = {
    length: selectedVariant?.length ?? "",
    laceType: selectedVariant?.lace_type ?? "",
    density: selectedVariant?.density ?? "",
    color: selectedVariant?.color ?? "",
  };

  const formatPrice = (price: number) =>
    `$${Number(price).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const handleVariantSelect = (variantId: string) => {
    setSelectedVariantId(variantId);
    setAdded(false);
    setQuantity(1);
  };

  const handleAddToCart = () => {
    if (!selectedVariant) {
      alert("This product has no available variants.");
      return;
    }

    if (!isAvailable) {
      alert("This variant is currently out of stock.");
      return;
    }

    if (!hasEnoughStock) {
      alert(
        `Only ${selectedVariant.stock_quantity} item(s) are available.`
      );
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedVariant, selectedOptions);
    }

    setAdded(true);

    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section className="product-details-page">

      {/* Main Product Image */}
      <ScrollReveal key={product.id} delay={400}>
        <div className="product-details-image">
          {productImage ? (
            <img src={productImage} alt={product.name} />
          ) : (
            <div className="product-image-placeholder">
              Image coming soon
            </div>
          )}
        </div>

        {/* Variant Image Selection */}
        {variants.length > 1 && (
          <div className="variant-gallery">
            {variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                className={`variant-thumbnail ${
                  selectedVariant?.id === variant.id
                    ? "variant-thumbnail-active"
                    : ""
                }`}
                onClick={() => handleVariantSelect(variant.id)}
                aria-label={`Select ${variant.length || "product"} variant`}
                aria-pressed={selectedVariant?.id === variant.id}
              >
                {variant.image_url ? (
                  <img
                    src={variant.image_url}
                    alt={`${product.name} ${variant.length || ""}`}
                  />
                ) : (
                  <span>Image unavailable</span>
                )}
              </button>
            ))}
          </div>
        )}
      </ScrollReveal>

      <div className="product-details-info">

        <ScrollReveal delay={400}>
          <p className="product-eyebrow">
            {product.category?.name || product.hair_type || "Hair"}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={450}>
          <h1>{product.name}</h1>
        </ScrollReveal>

        {/* Selected Variant Price */}
        <ScrollReveal delay={600}>
          <p className="product-details-price">
            {selectedVariant
              ? formatPrice(selectedVariant.price)
              : "Currently unavailable"}
          </p>
        </ScrollReveal>

        {/* Availability */}
        <ScrollReveal delay={650}>
          <p className="product-availability">
            <span
              className={
                isAvailable
                  ? "availability-in-stock"
                  : "availability-out-stock"
              }
            >
              {availabilityText}
            </span>
          </p>
        </ScrollReveal>

        <ScrollReveal delay={800}>
          <p className="product-hair-type">
            Hair Type:{" "}
            <strong>{product.hair_type || "Not specified"}</strong>
          </p>

          <p className="product-details-description">
            {product.description}
          </p>
        </ScrollReveal>

        {/* Selected Variant Specifications */}
        <ScrollReveal delay={850}>
          <h3>Selected Variant Details</h3>

          <div className="variant-specifications">
            <p>
              <strong>Length:</strong>{" "}
              {selectedVariant?.length
                ? `${selectedVariant.length} inches`
                : "Not specified"}
            </p>

            <p>
              <strong>Lace Type:</strong>{" "}
              {selectedVariant?.lace_type || "Not specified"}
            </p>

            <p>
              <strong>Density:</strong>{" "}
              {selectedVariant?.density || "Not specified"}
            </p>

            <p>
              <strong>Colour:</strong>{" "}
              {selectedVariant?.color || "Not specified"}
            </p>

            <p>
              <strong>SKU:</strong>{" "}
              {selectedVariant?.sku || "Not available"}
            </p>
          </div>
        </ScrollReveal>

        {/* General Product Features */}
        <ScrollReveal delay={850}>
          <h3>Product Features</h3>

          <ul className="product-features">
            {(product.features || []).map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </ScrollReveal>

        {/* Quantity */}
        <ScrollReveal delay={900}>
          <div className="details-quantity">
            <span>Quantity</span>

            <div className="quantity-control">
              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.max(1, q - 1))
                }
              >
                -
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                disabled={
                  !selectedVariant ||
                  (!isPreorder &&
                    quantity >= selectedVariant.stock_quantity)
                }
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Add to Cart */}
        <ScrollReveal delay={950}>
          <button
            type="button"
            className="add-button details-add-button"
            onClick={handleAddToCart}
            disabled={!selectedVariant || !isAvailable || !hasEnoughStock}
          >
            {!selectedVariant
              ? "Unavailable"
              : !isAvailable
                ? "Out of Stock"
                : !hasEnoughStock
                  ? "Insufficient Stock"
                  : added
                    ? "Added to Cart ✓"
                    : isPreorder
                      ? "Pre-order Now"
                      : "Add to Cart"}
          </button>
        </ScrollReveal>

        <ScrollReveal delay={1000}>
          <Link href="/shop" className="back-to-shop">
            Continue Shopping
          </Link>
        </ScrollReveal>

      </div>
    </section>
  );
}