const nodemailer = require("nodemailer")

const mailSender = async (email, title, body) => {
  try {
    // FIX: Added port and explicit secure flag.
    // Without port, nodemailer defaults may fail for many SMTP providers.
    // - For Gmail / most providers: use port 587, secure: false (STARTTLS)
    // - For SSL: use port 465, secure: true
    // Set MAIL_PORT in your .env (default: 587 if not set)
    let transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: parseInt(process.env.MAIL_PORT) || 587,
      secure: process.env.MAIL_PORT === "465", // true for 465, false for 587
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    })

    let info = await transporter.sendMail({
      from: `"Studynotion | CodeHelp" <${process.env.MAIL_USER}>`,
      to: `${email}`,
      subject: `${title}`,
      html: `${body}`,
    })
    console.log(info.response)
    return info
  } catch (error) {
    console.log(error.message)
    throw error // FIX: was swallowing errors with `return error.message` — now throws so callers can handle it
  }
}

module.exports = mailSender
