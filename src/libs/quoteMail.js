import nodemailer from "nodemailer";

const recipient = "info@computyne.com";

// Choose one transport before sending. Retrying with a second provider after
// an ambiguous timeout could deliver the same enquiry twice.
export function quoteMailer(env = process.env) {
  const { RESEND_API_KEY, QUOTE_FROM_EMAIL, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = env;
  if (RESEND_API_KEY && QUOTE_FROM_EMAIL) {
    return async ({ replyTo, subject, text }) => {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: QUOTE_FROM_EMAIL,
          to: [recipient],
          reply_to: replyTo, subject, text,
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error("Quote provider rejected the request");
    };
  }

  const port = Number(SMTP_PORT);
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS ||
      !Number.isInteger(port) || port < 1 || port > 65535) return null;
  const transport = nodemailer.createTransport({
    host: SMTP_HOST, port, secure: port === 465, requireTLS: true,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
    disableFileAccess: true, disableUrlAccess: true,
  });
  return async ({ replyTo, subject, text }) => {
    const result = await transport.sendMail({
      from: QUOTE_FROM_EMAIL || { name: "Computyne", address: SMTP_USER },
      to: recipient, replyTo, subject, text,
    });
    if (!result.accepted?.length) throw new Error("No quote recipient accepted");
  };
}
