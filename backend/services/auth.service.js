import mjml2html from "mjml";
import { sendMail } from "../libs/nodemailer.js";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

// Proper path resolve
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const sendVerificationMail = async ({ email, otp }) => {
  try {
    const templatePath = path.join(
      __dirname,
      "../template/emailVerification.mjml"
    );
    let template = await fs.readFile(templatePath, "utf-8");

    template = template.replace("{{OTP_CODE}}", otp);
    const { html } = mjml2html(template);

    await sendMail(
      email,
      "Email Verification",
      "Please verify your email",
      html
    );
  } catch (error) {
    console.error("Error while sending email:", error.message);
    throw new Error("Email sending failed");
  }
};

export const sendPasswordVerificationMail = async ({ email, otp }) => {
  try {
    const templatePath = path.join(
      __dirname,
      "../template/forgetPassworodMailVerification.mjml"
    );
    let template = await fs.readFile(templatePath, "utf-8");

    template = template.replace("{{OTP_CODE}}", otp);
    const { html } = mjml2html(template);

    await sendMail(email, "Password", "Please verify to reset password", html);
  } catch (error) {
    console.error("Error while sending email:", error.message);
    throw new Error("Email sending failed");
  }
};
