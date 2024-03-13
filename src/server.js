// server.js
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());

const transporter = nodemailer.createTransport({
    service: 'gmail',
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.USER,
    pass: process.env.APP_PASSWORD,
  },
});

app.post('/sendemail', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    
    const mailOptions = {
      from: 'info@cvidia.com',
      to: email,
      subject: subject,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
      html: <br>Hello We got your message, we will reach you soon...</br>,
      attachment: [
        {
            filename: 'sample.jpg',
            path: path.join(__dirname, 'sample.jpg'),
            contentType: 'image/jpg'
        }
      ]
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Email sent successfully!' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ error: 'Error sending email' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
