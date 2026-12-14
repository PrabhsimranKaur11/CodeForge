import nodemailer from "nodemailer";

const { EMAIL_USER, EMAIL_PASS } = process.env;

let transporter = null;

if (EMAIL_USER && EMAIL_PASS) {
  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });

  transporter.verify((error) => {
    if (error) {
      console.warn("⚠️  Email transporter could not verify:", error.message);
    } else {
      console.log("✅ Email transporter ready");
    }
  });
} else {
  console.log("ℹ️  Email not configured (EMAIL_USER/EMAIL_PASS missing) — password reset emails disabled.");
}

export default transporter;