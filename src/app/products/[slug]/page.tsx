import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductDetails from "@/components/ProductDetails";
import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import type { Product } from "@/types/product";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function ProductPageContent({ params }: ProductPageProps) {
  const { slug } = await params;

  const { data, error } = await supabase
    .from("products")
    .select(`
      id,
      name,
      slug,
      description,
      hair_type,
      is_active,
      category_id,
      features,
      category:categories!products_category_id_fkey (
        name
      ),
      product_variants (
        id,
        product_id,
        sku,
        length,
        lace_type,
        density,
        color,
        price,
        stock_quantity,
        is_preorder,
        is_active,
        image_url
      )
    `)
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    console.error("Error fetching product:", error);
    throw new Error("Unable to load product details.");
  }

  if (!data) {
    notFound();
  }
const product: Product = {
  ...data,

  category: Array.isArray(data.category)
    ? data.category[0] ?? null
    : data.category,

  product_variants: (data.product_variants ?? []).filter(
    (variant) => variant.is_active
  ),
};

  if (product.product_variants.length === 0) {
    notFound();
  }

  return (
    <main>
      <Navbar />
      <ProductDetails product={product} />
      <Footer />
    </main>
  );
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<p>Loading product details...</p>}>
      <ProductPageContent params={params} />
    </Suspense>
  );
}