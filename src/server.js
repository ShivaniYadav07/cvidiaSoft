const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ limit: "25mb" }));

const myemail = process.env.USER;
const mypassword = process.env.APP_PASSWORD;

function sendEmail({ recipient_email, OTP }) {
  return new Promise((resolve, reject) => {
    const transporter = nodemailer.createTransport({
      service: "hostinger",
      host: "smtp.hostinger.com",
      auth: {
        user: myemail,
        pass: mypassword,
      },
    });

    const mailConfigs = {
      from: process.env.FROM,
      to: recipient_email,
      subject: "KODING 101 PASSWORD RECOVERY",
      html: `<Your HTML Email Template with OTP here>`,
    };

    transporter.sendMail(mailConfigs, function (error, info) {
      if (error) {
        console.error(error);
        return reject({ message: `An error has occurred while sending email` });
      }
      console.log("Email sent: " + info.response);
      return resolve({ message: "Email sent successfully" });
    });
  });
}

app.post("/sendemail", (req, res) => {
  console.log("Request Body:", req.body);
  sendEmail(req.body)
    .then((response) => res.send(response.message))
    .catch((error) => res.status(500).send(error.message));
});

app.listen(port, () => {
  console.log(`nodemailerProject is listening at http://localhost:${port}`);
});
