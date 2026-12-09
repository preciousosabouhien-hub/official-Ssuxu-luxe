import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(value: string){
  return value.replace(/[&<>"']/g, (char) =>{
    const entities: Record<string, string> ={
      "&" : "&amp;",
      "<" : "&lt;",
      ">" : "&gt;",
      '"' : "&quot;",
      "'" : "&#39;",
    };
    return entities[char];
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      customer, shippingAddress, shippingMethod, items, } = body;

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
// Send emails only after successful order creation.
if (data?.success && data?.orderId && data?.orderNumber) {
  const customerName = escapeHtml(
    `${customer.firstName} ${customer.lastName}`
  );

  const customerEmail = escapeHtml(customer.email);
  const orderNumber = escapeHtml(data.orderNumber);
  const subtotal = Number(data.subtotal).toFixed(2);

  const address = escapeHtml(
    `${shippingAddress.address}, ${shippingAddress.city}, ${shippingAddress.state}, ${shippingAddress.country}`
  );

  const emailResults = await Promise.allSettled([
    // Customer confirmation
    resend.emails.send({
      from: "Ssuxuluxe Hair <orders@ssusuluxe.org>",
      to: customer.email,
      subject: `Order Confirmation - ${data.orderNumber}`,
      html: `
        <h2>Thank you for shopping with Ssuxuluxe Hair!</h2>

        <p>Hello ${customerName},</p>

        <p>Your order has been successfully received.</p>

        <h3>Order Details</h3>

        <p><strong>Order Number:</strong> ${orderNumber}</p>
        <p><strong>Order Total:</strong> $${subtotal}</p>

        <p>We will keep you updated as your order is processed.</p>

        <p>Thank you for choosing Ssuxuluxe Hair.</p>
      `,
    }),

    // Admin notification
    resend.emails.send({
      from: "Ssuxuluxe Hair <orders@ssusuluxe.org>",
      to: process.env.ADMIN_NOTIFICATION_EMAIL!,
      subject: `New Order Received - ${data.orderNumber}`,
      html: `
        <h2>New Order Received!</h2>

        <p><strong>Order Number:</strong> ${orderNumber}</p>

        <h3>Customer Information</h3>

        <p><strong>Name:</strong> ${customerName}</p>
        <p><strong>Email:</strong> ${customerEmail}</p>
        <p><strong>Phone:</strong> ${escapeHtml(customer.phone || "Not provided")}</p>

        <h3>Shipping Information</h3>

        <p>${address}</p>

        <p><strong>Shipping Method:</strong> ${escapeHtml(shippingMethod)}</p>

        <h3>Order Total</h3>

        <p>$${subtotal} USD</p>
      `,
    }),
  ]);

  emailResults.forEach((result, index) => {
    const emailType = index === 0 ? "Customer email" : "Admin email";

    if (result.status === "rejected") {
      console.error(`${emailType} failed:`, result.reason);
    } else if (result.value.error) {
      console.error(`${emailType} failed:`, result.value.error);
    }
  });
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