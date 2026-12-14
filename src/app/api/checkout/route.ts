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
function customerOrderEmail({
  customerName,
  orderNumber,
  subtotal,
  address,
}: {
  customerName: string;
  orderNumber: string;
  subtotal: string;
  address: string;
}) {
  return `
        <div style="
      padding: 40px 15px;
      font-family: Arial, sans-serif;
      color: #ff0697;
      border-radius:10px;
    ">

      <div style="
        max-width: 600px;
        margin: auto;
        background: #000000;
        border: 1px solid #EAE3DB;
        box-shadow: 0 10px 40px #ff0697f5;
        border-radius:10px;
      ">

<div style="max-width:600px;margin:auto;color:#fff;background:#050505;padding:35px;border:none;border-bottom:1px solid #fff;max-height:230px;">

  <div style="text-align:center;margin-bottom:25px;">
    <img
      src="https://www.ssusuluxe.org/ssuxuluxe_hair.svg"
      alt="Ssuxuluxe Hair"
      width="150"
      style="display:block;width:150px;max-width:100%;height:auto;margin:0 auto;background-color: #fff;border-radius: 10px;box-shadow: 0 20px 70px rgba(252, 8, 191, 0.76);"
    />
  </div>

  <h3 style="color:#ff0697f5;font-size:15px;letter-spacing:3px;font-weight:bold;text-align: center;">
    SSUXULUXE HAIR
  </h3>
          <h6 style="font-size:10px;letter-spacing:3px;text-align:center;
          color:#ffffff;">
            LUXURY IN EVERY STRAND
</h6>
        </div>

        <div style="padding: 40px 30px;">

          <p style="
            color: #ce95ced2;
            font-size: 12px;
            letter-spacing: 2px;
            text-align: center;
          ">
            ORDER CONFIRMATION
          </p>

          <h2 style="
            font-family: Georgia, serif;
            font-size: 29px;
            font-weight: normal;
            text-align: center;
            margin: 15px 0;
          ">
            Thank You For Your Order!
          </h2>

          <p style="
            text-align: center;
            color: #fff;
            line-height: 1.8;
            font-size: 14px;
          ">
            Hello ${customerName},<br />
            We're delighted you've chosen Ssuxuluxe Hair.
            Your order has been successfully received.
          </p>

          <div style="
            background: #FAF8F4;
            padding: 22px;
            margin: 30px 0;
            text-align: center;
            border-radius:10px;
          ">
            <p style="
              font-size: 11px;
              color: #000000;
              letter-spacing: 1px;
            ">
              YOUR ORDER NUMBER
            </p>

            <h3 style="
              font-family: Georgia, serif;
              font-size: 22px;
              margin: 8px 0;
            ">
              ${orderNumber}
            </h3>

            <p style="
              margin-bottom: 0;
              font-size: 14px;
            ">
              Order Total: <strong>$${subtotal} USD</strong>
            </p>
          </div>

          <h3 style="
            font-family: Georgia, serif;
            font-size: 19px;
            font-weight: normal;
          ">
            Shipping Information
          </h3>

          <p style="
            color: #fff;
            font-size: 15px;
            line-height: 1.8;
          ">
            ${address}
          </p>

          <p style="
            color: #ce95ced2;
            font-size: 15px;
            line-height: 1.8;
            margin-top: 30px;
          ">
            We'll keep you updated as your order moves
            through processing and shipping.
          </p>

          <p style="
            color: #d31f97;
            font-family: Georgia, serif;
            font-size: 14px;
            margin-top: 30px;
          ">
            With love,<br />
            Ssuxuluxe Hair
          </p>
                <p style="
            color: #ffffff;
            font-family: Georgia, serif;
            font-size: 10px;
            margin-top: 40px;
             text-align: center;
             word-spacing: 2;
          ">
            This is an automated message, so please don't reply to it.<br />
            
          </p>
          </div>
           <div style="
          background: #ff0697;
          padding: 25px;
          text-align: center;
          border-top: 1px solid #EAE3DB;
          border-bottom-right-radius: 10px;
          border-bottom-left-radius: 10px;
        ">
          <p style="
            color: #000000;
            font-size: 12px;
            letter-spacing: 1px;
          ">
            SSUXULUXE HAIR
          </p>
      
          <p style="
            color: #ffffff;
            font-size: 12px;
          ">
            Luxury in every strand.
          </p>
          
          <p style="
            font-size: 11px;
            color: #000000;
          ">
            © ${new Date().getFullYear()} Ssuxuluxe Hair.
            All rights reserved.
          </p>
        </div>
      </div>
    </div>
  `;
}
function adminOrderEmail({
  customerName,
  customerEmail,
  customerPhone,
  orderNumber,
  subtotal,
  address,
  shippingMethod,
}: {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  orderNumber: string;
  subtotal: string;
  address: string;
  shippingMethod: string;
}) {
  return `<div style="
      padding: 40px 15px;
      border-radius:10px;
      font-family: Arial, sans-serif;
      color: #f9eefa;
    ">
      <div style="
        max-width: 600px;
        margin: auto;
        background: #800291;
        box-shadow: 0 10px 40px #800291;
        border: 1px solid #EAE3DB;
        border-radius:10px;
      ">

       
<div style="max-width:600px;margin:auto;color:#fff;background:#050505;padding:35px;border:none;
border-top-right-radius:10px;border-top-left-radius:10px;border-bottom:1px solid #fff;max-height:230px;">

  <div style="text-align:center;margin-bottom:25px;">
    <img
      src="https://www.ssusuluxe.org/ssuxuluxe_hair.svg"
      alt="Ssuxuluxe Hair"
      width="150"
      style="display:block;width:150px;max-width:100%;height:auto;margin:0 auto;background-color: #fff;border-radius: 10px;box-shadow: 0 20px 70px rgba(252, 8, 191, 0.76);"
    />
  </div>

  <h3 style="color:#fff;font-size:15px;letter-spacing:3px;font-weight:bold;text-align: center;">
    SSUXULUXE HAIR
  </h3>
          <h6 style="font-size:10px;letter-spacing:3px;text-align:center;
          color:#ffffff;">
            LUXURY IN EVERY STRAND
</h6>
           <h6 style="font-size:8px;letter-spacing: 1.5;color:#c90be2;text-align:center;"> ADMIN NOTIFICATION
           </h6>
        </div>

        <div style="padding: 35px 30px;">

          <p style="
            color: #fffaf5;
            font-size: 12px;
            letter-spacing: 2px;
          ">
            NEW ORDER RECEIVED
          </p>

          <h2 style="
            font-family: Georgia, serif;
            font-size: 23px;
            font-weight: normal;
          ">
            A new order has arrived.
          </h2>

          <div style="
            background: #FAF8F4;
            padding: 20px;
            margin: 25px 0;
            border-left: 6px solid #04c024;
          ">
            <p style="font-size: 12px; color: #006912">
              ORDER NUMBER
            </p>

            <h2 style="
              font-family: Georgia, serif;
              margin: 5px 0;
              color:#000000;
            ">
              ${orderNumber}
            </h2>

            <p style="margin-bottom: 0;color:#000000;">
              Order Total: <strong>$${subtotal} USD</strong>
            </p>
          </div>

          <h3 style="font-family: Georgia, serif;">
            Customer Details
          </h3>

          <p style="font-size: 14px; line-height: 1.9; color: #e7e3e3;">
            <strong>Name:</strong> ${customerName}<br />
            <strong>Email:</strong> ${customerEmail}<br />
            <strong>Phone:</strong> ${customerPhone}
          </p>

          <hr style="border: none; border-top: 1px solid #EAE3DB; margin: 25px 0;" />

          <h3 style="font-family: Georgia, serif;">
            Shipping Details
          </h3>

          <p style="font-size: 14px; line-height: 1.9; color: #ffffff;">
            <strong>Address:</strong><br />
            ${address}<br /><br />

            <strong>Shipping Method:</strong>
            ${shippingMethod}
          </p>

          <div style="text-align: center; margin-top: 35px;">
            <a
              href="https://admin.ssusuluxe.org/"
              style="
                display: inline-block;
                background: #000000;
                border-radius:10px;
                color: #FFFFFF;
                padding: 15px 28px;
                text-decoration: none;
                font-size: 13px;
                letter-spacing: 1px;
              "
            >
              VIEW ADMIN DASHBOARD
            </a>
          </div>

        </div>

        <div style="
          background: #000000;
          padding: 22px;
          text-align: center;
          border-top: 1px solid #EAE3DB;
          border-bottom-left-radius: 10px;
          border-bottom-right-radius: 10px;
        ">
          <p style="
            color: #c90be2;
            font-size: 12px;
            letter-spacing: 1px;
          ">
            SSUXULUXE HAIR
          </p>

          <p style="font-size: 11px; color: #ffffff;">
            Internal order notification.
          </p>
        </div>

      </div>
    </div>
  `;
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
      html: customerOrderEmail({
        customerName,
        orderNumber,
        subtotal,
        address,
      }),
    }),

    // Admin notification
    resend.emails.send({
      from: "Ssuxuluxe Hair <orders@ssusuluxe.org>",
      to: (process.env.ADMIN_NOTIFICATION_EMAIL || "")
          .split(",")
          .map((email) => email.trim())
          .filter(Boolean),
          
      subject: `New Order Received - ${data.orderNumber}`,
      html: adminOrderEmail({
        customerName,
        customerEmail,
        customerPhone: escapeHtml(customer.phone || "Not provided"),
        orderNumber,
        subtotal,
        address,
        shippingMethod:escapeHtml(shippingMethod),
      }),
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