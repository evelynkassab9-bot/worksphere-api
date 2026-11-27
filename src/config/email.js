const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const sendPasswordResetEmail = async (email, resetUrl) => {
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) {
    throw new Error("Email service is not configured");
  }

  const result = await resend.emails.send({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "Reset your WorkSphere password",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
        <h2>Password Reset</h2>
        <p>We received a request to reset your WorkSphere password.</p>
        <p>Click the button below to choose a new password:</p>
        <a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px;">Reset Password</a>
        <p>This link expires in 15 minutes.</p>
        <p>If you did not request this, you can ignore this email.</p>
      </div>
    `
  });

  if (result.error) {
    throw new Error(result.error.message || "Failed to send password reset email");
  }

  return result.data;
};

module.exports = { sendPasswordResetEmail };