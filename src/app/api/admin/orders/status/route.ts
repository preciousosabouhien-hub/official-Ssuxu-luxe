import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

const allowedOrigins = [
  "https://admin.ssusuluxe.org",
  "http://localhost:5173",
];

function corsHeaders(origin: string | null) {
  const allowedOrigin =
    origin && allowedOrigins.includes(origin) ? origin : "";

  return {
    ...(allowedOrigin && {
      "Access-Control-Allow-Origin": allowedOrigin,
    }),
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    Vary: "Origin",
  };
}

export async function OPTIONS(request: Request) {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders(request.headers.get("origin")),
  });
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

// Customer status email template
function statusEmail(
  customerName: string,
  orderNumber: string,
  heading: string,
  message: string
) {
  return `
    <div style="background:#FAF8F4;padding:40px 15px;
     font-family:Arial,sans-serif;color: #ff0697;">
      <div style="max-width:600px;margin:auto;
      background:#000000;padding:40px 30px;
      box-shadow: 0 10px 40px #ff0697f5;
      border:1px solid #ffffff;
      border-radius:10px;">

     
<div style="max-width:600px;margin:auto;color:#fff;background:#050505;padding:35px;border:1px solid #eee5dc;border-radius:10px;max-height:230px;">

  <div style="text-align:center;margin-bottom:25px;">
    <img
      src="https://www.ssusuluxe.org/ssuxuluxe_hair.svg"
      alt="Ssuxuluxe Hair"
      width="150"
      style="display:block;width:150px;max-width:100%;height:auto;margin:0 auto;background-color: #fff;border-radius: 10px;box-shadow: 0 20px 70px rgba(252, 8, 191, 0.76);"
    />
  </div>

  <h3 style="color:#a756bb;font-size:15px;letter-spacing:3px;font-weight:bold;text-align: center;">
    SSUXULUXE HAIR
  </h3>
          <h6 style="font-size:10px;letter-spacing:3px;text-align:center;
          color:#ffffff;">
            LUXURY IN EVERY STRAND
</h6>
        </div>

        <div style="padding:35px 0;text-align:center;">

          <p style="font-size:11px;letter-spacing:2px;
          color:#ce95ced2;">
            ORDER UPDATE
          </p>

          <h2 style="font-family:Georgia,serif;
          font-size:27px;font-weight:normal;">
            ${heading}
          </h2>

          <p style="font-size:14px;line-height:1.8;
          color:#ce95ced2;">
            Dear ${customerName},<br /><br />
            ${message}
          </p>

          <div style="background:#FAF8F4;
          padding:20px;margin-top:25px;">
            <p style="font-size:11px;
            color:#000000;letter-spacing:1px;">
              ORDER NUMBER
            </p>

            <strong>${orderNumber}</strong>
          </div>

        </div>

        <div style="text-align:center;
        border-top:1px solid #ffffff;padding-top:20px;">

          <p style="font-size:12px;color:#ce95ced2;">
            Thank you for shopping with Ssuxuluxe Hair.
          </p>

          <p style="font-size:11px;color:#ffffff;">
            Luxury in every strand.
          </p>

        </div>

      </div>
    </div>
  `;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const headers = corsHeaders(origin);

  try {
    // 1. Verify request origin
    if (!origin || !allowedOrigins.includes(origin)) {
      return NextResponse.json(
        { error: "Unauthorized origin." },
        { status: 403, headers }
      );
    }

    // 2. Verify administrator access token
    const authorization = request.headers.get("authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401, headers }
      );
    }

    const accessToken = authorization.slice(7);

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error("Supabase environment variables are missing.");
    }
const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey,
  {
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  }
);

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(accessToken);

    if (authError || !user) {
      return NextResponse.json(
        { error: "Invalid or expired session." },
        { status: 401, headers }
      );
    }

    // 3. Verify administrator role
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    if (profileError || profile?.role !== "admin") {
      return NextResponse.json(
        { error: "Administrator access required." },
        { status: 403, headers }
      );
    }

    // 4. Validate request information
    const body = await request.json();

    const { orderId, statusType, status } = body;

    if (
      typeof orderId !== "string" ||
      !orderId.trim() ||
      typeof status !== "string" ||
      !status
    ) {
      return NextResponse.json(
        { error: "Missing order update information." },
        { status: 400, headers }
      );
    }

    const validOrderStatuses = [
      "pending",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
    ];

    const validShippingStatuses = [
      "Shipped",
      "Delivered",
    ];

    if (
      statusType === "order" &&
      !validOrderStatuses.includes(status)
    ) {
      return NextResponse.json(
        { error: "Invalid order status." },
        { status: 400, headers }
      );
    }

    if (
      statusType === "shipping" &&
      !validShippingStatuses.includes(status)
    ) {
      return NextResponse.json(
        { error: "Invalid shipping status." },
        { status: 400, headers }
      );
    }

    if (statusType !== "order" && statusType !== "shipping") {
      return NextResponse.json(
        { error: "Invalid status type." },
        { status: 400, headers }
      );
    }

    // 5. Retrieve existing order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .select(`
        id,
        order_number,
        customer_email,
        first_name,
        last_name,
        order_status,
        shipping_status
      `)
      .eq("id", orderId)
      .maybeSingle();

    if (orderError || !order) {
      return NextResponse.json(
        { error: "Order not found." },
        { status: 404, headers }
      );
    }

    const currentStatus =
      statusType === "order"
        ? order.order_status
        : order.shipping_status;

    // 6. Prevent duplicate status updates
    if (currentStatus === status) {
      return NextResponse.json(
        {
          success: true,
          message: "Status is already up to date.",
        },
        { status: 200, headers }
      );
    }

    // 7. Update the correct status column
    const updateColumn =
      statusType === "order"
        ? "order_status"
        : "shipping_status";

    const updatePayload =
      statusType === "order"
        ? {
            order_status: status,
            updated_at: new Date().toISOString(),
          }
        : {
            shipping_status: status,
            updated_at: new Date().toISOString(),
          };

    let updateQuery = supabase
      .from("orders")
      .update(updatePayload)
      .eq("id", orderId);

    // Only update if the status has not changed since it was fetched.
    if (currentStatus === null) {
      updateQuery = updateQuery.is(updateColumn, null);
    } else {
      updateQuery = updateQuery.eq(updateColumn, currentStatus);
    }

    const { data: updatedOrder, error: updateError } =
      await updateQuery
        .select("id")
        .maybeSingle();

    if (updateError) {
      console.error("Order status update failed:", updateError);

      return NextResponse.json(
        { error: "Unable to update order status." },
        { status: 400, headers }
      );
    }

    if (!updatedOrder) {
      return NextResponse.json(
        {
          error: "The order status changed or could not be updated. Refresh and try again.",
        },
        { status: 409, headers }
      );
    }

    // 8. Determine the appropriate customer email
    let heading = "";
    let message = "";

    if (statusType === "order" && status === "processing") {
      heading = "Your Order Is Being Prepared";

      message =
        "Your order has been received and is now being processed. We will keep you updated as it progresses.";
    }

    if (statusType === "shipping" && status === "Shipped") {
      heading = "Your Order Is On Its Way";

      message =
        "Your order has been shipped and is on its way to you. Thank you for choosing Ssuxuluxe Hair.";
    }

    if (statusType === "shipping" && status === "Delivered") {
      heading = "Your Order Has Been Delivered";

      message =
        "Your order has been marked as delivered. We hope you enjoy your Ssuxuluxe Hair purchase.";
    }

    // 9. Send customer email
    if (heading && order.customer_email) {
      try {
        if (!process.env.RESEND_API_KEY) {
          throw new Error("RESEND_API_KEY is missing.");
        }

        const resend = new Resend(process.env.RESEND_API_KEY);

        const result = await resend.emails.send({
          from: "Ssuxuluxe Hair <orders@ssusuluxe.org>",
          to: order.customer_email,
          subject: `${heading} - ${order.order_number}`,
          html: statusEmail(
            escapeHtml(
              `${order.first_name} ${order.last_name}`
            ),
            escapeHtml(order.order_number),
            heading,
            message
          ),
        });

        if (result.error) {
          console.error("Status email failed:", result.error);
        }
      } catch (emailError) {
        // Email failure should not undo a successful order update.
        console.error("Status email error:", emailError);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Order status updated successfully.",
      },
      { status: 200, headers }
    );

  } catch (error) {
    console.error("Order status API error:", error);

    return NextResponse.json(
      {
        error: "Something went wrong while updating the order.",
      },
      { status: 500, headers }
    );
  }
}