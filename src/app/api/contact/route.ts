import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { adminDb } from "@/lib/firebaseAdminApp";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Helper function to validate email
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactFormData;
    const { name, email, subject, message } = body;

    // Validate input
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: "Message must be at least 10 characters long" },
        { status: 400 }
      );
    }

    // Store in Firestore (if available)
    if (adminDb) {
      await adminDb.collection("enquiries").add({
        name,
        email,
        subject,
        message,
        status: "new",
        createdAt: new Date(),
      });
    }

    // Send email using SMTP (Nodemailer) or fallback to Resend
    const smtpHost = process.env.SMTP_HOST?.replace(/['"]/g, "");
    const smtpPort = process.env.SMTP_PORT?.replace(/['"]/g, "");
    const smtpUser = process.env.SMTP_USER?.replace(/['"]/g, "");
    const smtpPass = process.env.SMTP_PASS?.replace(/['"]/g, "");

    if (smtpHost && smtpPort && smtpUser && smtpPass) {
      const nodemailer = await import("nodemailer");
      const isSecure = parseInt(smtpPort) === 465;
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort),
        secure: isSecure, // true for port 465, false for 587
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        tls: {
          rejectUnauthorized: false,
        },
      });

      // Send enquiry notification to Kovai Fastners
      try {
        await transporter.sendMail({
          from: `"Kovai Fastners Website" <${smtpUser}>`,
          to: process.env.CONTACT_EMAIL || "kovaifastners@yahoo.com",
          subject: `Contact Form - Kovai Fastners: ${subject}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>Subject:</strong> ${subject}</p>
            <h3>Message:</h3>
            <p>${message.replace(/\n/g, "<br>")}</p>
            <hr>
            <p><small>Submitted at: ${new Date().toISOString()}</small></p>
          `,
        });
      } catch (notificationError) {
        console.error("Failed to send enquiry notification to company:", notificationError);
        throw notificationError; // Re-throw to trigger the 500 block since company must get the email
      }

      // Send auto-reply confirmation to the customer
      try {
        await transporter.sendMail({
          from: `"Kovai Fastners" <${smtpUser}>`,
          to: email,
          subject: "Thank you for contacting Kovai Fastners",
          html: `
            <h2>Thank you for contacting Kovai Fastners</h2>
            <p>Dear ${name},</p>
            <p>We have received your enquiry regarding "<strong>${subject}</strong>".</p>
            <p>Our team is reviewing your message and we will get back to you soon.</p>
            <br>
            <p>Best regards,</p>
            <p><strong>Kovai Fastners Team</strong></p>
            <hr>
            <p><small>This is an automated response. Please do not reply directly to this email.</small></p>
          `,
        });
      } catch (replyError) {
        // Log the error but do not fail the request if the auto-reply fails (e.g. invalid customer email)
        console.error("Failed to send customer auto-reply confirmation:", replyError);
      }
    } else if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const contactEmail = process.env.CONTACT_EMAIL || "kovaifastners@yahoo.com";
      
      // Send enquiry notification to Kovai Fastners
      try {
        await resend.emails.send({
          from: "noreply@kovaifastnerscompany.com",
          to: contactEmail,
          replyTo: email,
          subject: `New Contact Form Submission: ${subject}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <h3>Message:</h3>
            <p>${message.replace(/\n/g, "<br>")}</p>
            <hr>
            <p><small>Submitted at: ${new Date().toISOString()}</small></p>
          `,
        });
      } catch (notificationError) {
        console.error("Failed to send enquiry via Resend:", notificationError);
        throw notificationError;
      }

      // Send auto-reply confirmation to the customer
      try {
        await resend.emails.send({
          from: "noreply@kovaifastnerscompany.com",
          to: email,
          replyTo: contactEmail,
          subject: "Thank you for contacting Kovai Fastners",
          html: `
            <h2>Thank you for contacting Kovai Fastners</h2>
            <p>Dear ${name},</p>
            <p>We have received your enquiry regarding "<strong>${subject}</strong>".</p>
            <p>Our team is reviewing your message and we will get back to you soon.</p>
            <br>
            <p>Best regards,</p>
            <p><strong>Kovai Fastners Team</strong></p>
            <hr>
            <p><small>This is an automated response. Please do not reply directly to this email.</small></p>
          `,
        });
      } catch (replyError) {
        console.error("Failed to send Resend customer auto-reply:", replyError);
      }
    }

    return NextResponse.json(
      { message: "Message sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to process your request. Please try again later." },
      { status: 500 }
    );
  }
}
