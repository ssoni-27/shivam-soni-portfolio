import { Router, Request, Response } from "express";
import nodemailer from "nodemailer";

export const contactRouter = Router();

contactRouter.post("/", async (req: Request, res: Response) => {
  const { name, email, service, message } = req.body as {
    name?: string;
    email?: string;
    service?: string;
    message?: string;
  };

  if (!name || !email || !message) {
    res.status(400).json({ error: "Name, email, and message are required." });
    return;
  }

  const gmailUser = process.env.GMAIL_USER || "1.ssoni1999@gmail.com";
  const gmailPass = process.env.GMAIL_APP_PASSWORD;

  if (!gmailPass) {
    // Fallback: log the inquiry and return success so the UI still works
    req.log?.info({ name, email, service, message }, "Contact form submission (email not configured)");
    res.json({ ok: true, note: "Saved — configure GMAIL_APP_PASSWORD to receive emails." });
    return;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: gmailUser, pass: gmailPass },
  });

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;color:#1a1a2e">
      <h2 style="color:#c9a84c;border-bottom:2px solid #c9a84c;padding-bottom:8px">New Enquiry — Shivam Soni Website</h2>
      <table style="width:100%;border-collapse:collapse">
        <tr><td style="padding:8px 0;color:#666;width:120px">Name</td><td style="padding:8px 0;font-weight:bold">${name}</td></tr>
        <tr><td style="padding:8px 0;color:#666">Email</td><td style="padding:8px 0"><a href="mailto:${email}" style="color:#c9a84c">${email}</a></td></tr>
        <tr><td style="padding:8px 0;color:#666">Service</td><td style="padding:8px 0">${service || "Not specified"}</td></tr>
        <tr><td style="padding:8px 0;color:#666;vertical-align:top">Message</td><td style="padding:8px 0;white-space:pre-line">${message}</td></tr>
      </table>
      <hr style="border:none;border-top:1px solid #eee;margin:24px 0">
      <p style="color:#999;font-size:12px">Sent via shivavsoni.replit.app contact form</p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"Shivam Soni Website" <${gmailUser}>`,
      to: gmailUser,
      replyTo: email,
      subject: `New Enquiry: ${service || "General"} — from ${name}`,
      html,
    });
    res.json({ ok: true });
  } catch (err) {
    req.log?.error(err, "Failed to send contact email");
    res.status(500).json({ error: "Failed to send. Please email directly at 1.ssoni1999@gmail.com" });
  }
});
