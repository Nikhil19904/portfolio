import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,

    pass: process.env.EMAIL_PASS,
  },
});

export const sendEmail = async (data) => {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,

    to: process.env.EMAIL_USER,

    subject: "New Portfolio Contact Message 🚀",

    html: `

    <h2>New Contact</h2>

    <p>
    <b>Name:</b> ${data.name}
    </p>


    <p>
    <b>Email:</b> ${data.email}
    </p>


    <p>
    <b>Message:</b> ${data.message}
    </p>


    `,
  });
};
