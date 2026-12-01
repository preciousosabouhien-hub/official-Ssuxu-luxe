import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      customer,
      shippingAddress,
      shippingMethod,
      items,
    } = body;

    if (
      !customer?.firstName ||
      !customer?.lastName ||
      !customer?.email ||
      !shippingAddress?.address ||
      !shippingAddress?.city ||
      !shippingAddress?.state ||
      !shippingAddress?.country ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return NextResponse.json(
        { error: "Please provide all required checkout information." },
        { status: 400 }
      );
    }

    const { data, error } = await supabase.rpc("create_store_order", {
      p_customer: customer,
      p_shipping: shippingAddress,
      p_shipping_method: shippingMethod,
      p_items: items.map((item: { productId: string; variantId: string; quantity: number }) => ({
        productId: item.productId,
        variantId: item.variantId,
        quantity: item.quantity,
      })),
    });

    if (error) {
      console.error("Order creation error:", error);

      return NextResponse.json(
        { error: error.message || "Unable to create your order." },
        { status: 400 }
      );
    }

    return NextResponse.json(data, { status: 201 });

  } catch (error) {
    console.error("Checkout API error:", error);

    return NextResponse.json(
      { error: "Something went wrong while processing your order." },
      { status: 500 }
    );
  }
}