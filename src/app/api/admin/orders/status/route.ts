import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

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

function statusEmail(
  customerName: string,
  orderNumber: string,
  heading: string,
  message: string
) {
  return `
    <div style="background:#FAF8F4;padding:40px 15px;font-family:Arial,sans-serif;color:#3D2920;">
      <div style="max-width:600px;margin:auto;background:#ffffff;padding:40px 30px;border:1px solid #eee5dc;">

        <div style="text-align:center;border-bottom:1px solid #eee5dc;padding-bottom:25px;">
          <h1 style="font-family:Georgia,serif;letter-spacing:3px;font-size:25px;margin:0;">
            SSUXULUXE HAIR
          </h1>
          <p style="font-size:10px;letter-spacing:3px;color:#98765B;">
            LUXURY IN EVERY STRAND
          </p>
        </div>

        <div style="padding:35px 0;text-align:center;">
          <p style="font-size:11px;letter-spacing:2px;color:#98765B;">
            ORDER UPDATE
          </p>

          <h2 style="font-family:Georgia,serif;font-size:27px;font-weight:normal;">
            ${heading}
          </h2>

          <p style="font-size:14px;line-height:1.8;color:#66564d;">
            Dear ${customerName},<br /><br />
            ${message}
          </p>

          <div style="background:#FAF8F4;padding:20px;margin-top:25px;">
            <p style="font-size:11px;color:#98765B;letter-spacing:1px;">
              ORDER NUMBER
            </p>
            <strong>${orderNumber}</strong>
          </div>
        </div>

        <div style="text-align:center;border-top:1px solid #eee5dc;padding-top:20px;">
          <p style="font-size:12px;color:#98765B;">
            Thank you for shopping with Ssuxuluxe Hair.
          </p>
          <p style="font-size:11px;color:#999;">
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
    // Verify request origin.
    if (!origin || !allowedOrigins.includes(origin)) {
      return NextResponse.json(
        { error: "Unauthorized origin." },
        { status: 403, headers }
      );
    }

    // Verify administrator access token.
    const authorization = request.headers.get("authorization");

    if (!authorization?.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401, headers }
      );
    }

    const accessToken = authorization.replace("Bearer ", "");

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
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
// Verify administrator role.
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