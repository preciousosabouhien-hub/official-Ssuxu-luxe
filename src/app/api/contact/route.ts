import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const allowedSubjects = [
  "Product Enquiry",
  "Order Status",
  "Shipping",
  "Returns",
  "Other",
];

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, order, subject, message } = body;

    // Validate required fields
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !subject.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const customerName = name.trim();
    const customerEmail = email.trim();
    const customerMessage = message.trim();
    const orderNumber = typeof order === "string" ? order.trim() : "";

    if (
      customerName.length > 100 ||
      customerEmail.length > 254 ||
      orderNumber.length > 50 ||
      customerMessage.length > 5000
    ) {
      return NextResponse.json(
        { error: "One or more fields exceed the allowed length." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!allowedSubjects.includes(subject)) {
      return NextResponse.json(
        { error: "Please select a valid enquiry type." },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is missing.");

      return NextResponse.json(
        { error: "Unable to send your message right now." },
        { status: 500 }
      );
    }

    const recipients = (
      process.env.ADMIN_NOTIFICATION_EMAIL || ""
    )
      .split(",")
      .map((email) => email.trim())
      .filter(Boolean);

    if (recipients.length === 0) {
      console.error("Admin notification recipients are missing.");

      return NextResponse.json(
        { error: "Unable to send your message right now." },
        { status: 500 }
      );
    }

    const safeName = escapeHtml(customerName);
    const safeEmail = escapeHtml(customerEmail);
    const safeSubject = escapeHtml(subject);
    const safeOrder = escapeHtml(orderNumber || "Not provided");
    const safeMessage = escapeHtml(customerMessage).replace(/\n/g, "<br>");

    const { error } = await resend.emails.send({
      from: "Ssuxuluxe Hair <orders@ssusuluxe.org>",
      to: recipients,
      replyTo: customerEmail,
      subject: `Contact Enquiry: ${subject}`,
      html: `
          <div style="max-width:600px;margin:auto;color:#fff;background:#050505;padding:35px;border:1px solid #eee5dc;border-radius:10px;">

  <div style="text-align:center;margin-bottom:25px;">
    <img
      src="https://www.ssusuluxe.org/ssuxuluxe_hair.svg"
      alt="Ssuxuluxe Hair"
      width="150"
      style="display:block;width:150px;max-width:100%;height:auto;margin:0 auto;background-color: #fff;border-radius: 10px;box-shadow: 0 20px 70px rgba(252, 8, 191, 0.76);"
    />
  </div>

  <p style="color:#a756bb;font-size:11px;letter-spacing:3px;font-weight:bold;">
    SSUXULUXE HAIR
  </p>

            <h1 style="font-family:Georgia,serif;font-size:27px;font-weight:normal;">
              New Customer Enquiry
            </h1>

            <p style="color:#a756bb;font-size:14px;line-height:1.8;">
              A customer has submitted a message through your website contact form.
            </p>

            <hr style="border:none;border-top:1px solid #eee5dc;margin:25px 0;">

            <p><strong>Customer Name:</strong> ${safeName}</p>
            <p><strong>Email Address:</strong> ${safeEmail}</p>
            <p><strong>Enquiry Type:</strong> ${safeSubject}</p>
            <p><strong>Order Number:</strong> ${safeOrder}</p>

            <h3 style="font-family:Georgia,serif;font-weight:normal;margin-top:30px;">
              Customer Message
            </h3>

            <p style="color:#a756bb;font-size:14px;line-height:1.9;">
              ${safeMessage}
            </p>

            <hr style="border:none;border-top:1px solid #eee5dc;margin:30px 0;">

            <p style="color:#a756bb;font-size:11px;">
              Ssuxuluxe Hair Customer Support
            </p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Contact email error:", error);

      return NextResponse.json(
        { error: "Your message could not be sent. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}