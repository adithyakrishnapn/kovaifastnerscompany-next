import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { adminDb } from "@/lib/firebaseAdminApp";
import { FieldValue } from "firebase-admin/firestore";

interface TrackerData {
  userAgent: string;
  language: string;
  referrer: string;
  screenResolution: string;
  timezone: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as TrackerData;
    const { userAgent, language, referrer, screenResolution, timezone } = body;

    // Increment unique website views in Firestore
    if (adminDb) {
      try {
        await adminDb.collection("analytics").doc("counters").set({
          views: FieldValue.increment(1)
        }, { merge: true });
      } catch (dbError) {
        console.error("Failed to increment views in database:", dbError);
      }
    }

    // Get IP address from headers
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      request.headers.get("x-real-ip") ||
      "127.0.0.1";

    let geoData: any = null;

    // Perform geolocation lookup if not local
    if (ip && ip !== "127.0.0.1" && ip !== "::1" && !ip.startsWith("192.168.") && !ip.startsWith("10.")) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 4000);
        const res = await fetch(`http://ip-api.com/json/${ip}`, {
          signal: controller.signal,
        });
        clearTimeout(timeoutId);
        if (res.ok) {
          geoData = await res.json();
        }
      } catch (err) {
        console.error("GeoIP lookup failed:", err);
      }
    }

    const city = geoData?.city || "Unknown";
    const region = geoData?.regionName || geoData?.region || "Unknown";
    const country = geoData?.country || "Unknown";
    const zip = geoData?.zip || "Unknown";
    const isp = geoData?.isp || "Unknown";
    const org = geoData?.org || "Unknown";

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
        <h2 style="color: #333; border-bottom: 2px solid #0056b3; padding-bottom: 10px; margin-top: 0;">New Visitor Tracked</h2>
        
        <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
          <tr style="background-color: #f8f9fa;">
            <th style="padding: 10px; border: 1px solid #dee2e6; text-align: left; width: 40%;">Detail Field</th>
            <th style="padding: 10px; border: 1px solid #dee2e6; text-align: left; width: 60%;">Value</th>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #dee2e6; font-weight: bold;">IP Address</td>
            <td style="padding: 10px; border: 1px solid #dee2e6; color: #0056b3;">${ip}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #dee2e6; font-weight: bold;">Location</td>
            <td style="padding: 10px; border: 1px solid #dee2e6;">${city}, ${region}, ${country} (${zip})</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #dee2e6; font-weight: bold;">ISP / Org</td>
            <td style="padding: 10px; border: 1px solid #dee2e6;">${isp} / ${org}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #dee2e6; font-weight: bold;">Referrer</td>
            <td style="padding: 10px; border: 1px solid #dee2e6;">${referrer || "Direct Visit"}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #dee2e6; font-weight: bold;">User Agent</td>
            <td style="padding: 10px; border: 1px solid #dee2e6; font-size: 13px;">${userAgent}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #dee2e6; font-weight: bold;">Screen Resolution</td>
            <td style="padding: 10px; border: 1px solid #dee2e6;">${screenResolution}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #dee2e6; font-weight: bold;">Language</td>
            <td style="padding: 10px; border: 1px solid #dee2e6;">${language}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #dee2e6; font-weight: bold;">Timezone</td>
            <td style="padding: 10px; border: 1px solid #dee2e6;">${timezone}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #dee2e6; font-weight: bold;">Timestamp</td>
            <td style="padding: 10px; border: 1px solid #dee2e6;">${new Date().toISOString()}</td>
          </tr>
        </table>
        
        <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="font-size: 12px; color: #777; text-align: center; margin-bottom: 0;">
          Kovai Fastners Website Tracking Service
        </p>
      </div>
    `;

    // Send email using SMTP (Nodemailer) or fallback to Resend
    const smtpHost = process.env.SMTP_HOST?.replace(/['"]/g, "");
    const smtpPort = process.env.SMTP_PORT?.replace(/['"]/g, "");
    const smtpUser = process.env.SMTP_USER?.replace(/['"]/g, "");
    const smtpPass = process.env.SMTP_PASS?.replace(/['"]/g, "");
    
    const recipientEmail = process.env.VISITOR_NOTIFICATION_EMAIL || "websitecrackerkfc@gmail.com";

    if (smtpHost && smtpPort && smtpUser && smtpPass) {
      const nodemailer = await import("nodemailer");
      const isSecure = parseInt(smtpPort) === 465;
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort),
        secure: isSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        tls: {
          rejectUnauthorized: false,
        },
      });

      await transporter.sendMail({
        from: `"Visitor Tracker" <${smtpUser}>`,
        to: recipientEmail,
        subject: `New Visitor Alert - Kovai Fastners`,
        html: emailHtml,
      });
    } else if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: "noreply@kovaifastnerscompany.com",
        to: recipientEmail,
        subject: `New Visitor Alert - Kovai Fastners`,
        html: emailHtml,
      });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Visitor tracking error:", error);
    // Silent fail to client so visitor experience is not disrupted
    return NextResponse.json(
      { error: "Failed to track visit" },
      { status: 500 }
    );
  }
}
