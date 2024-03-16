require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const app = express();

const port = 5000;

app.use(cors());
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ limit: '25mb', extended: true }));
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    next();
});

function sendEmail(username, email, subject, message) {
    return new Promise((resolve, reject) => {
        const transporter = nodemailer.createTransport({
            service: process.env.SMTP_SERVICE,
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT,
            secure: false,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        });

        const mailToUser = {
            from: `"Team Cvidia ${process.env.FROM}`,
            to: email,
            subject: 'Thank you for your message',
            text: `Dear ${username},\n\nThank you for reaching out to us. We have received your message and will respond as soon as possible.\n\nBest regards,\nThe Cvidia Team`
        };

        const mailToYou = {
            from: `${process.env.FROM}`,
            to: `${process.env.SMTP_USER}, shivaniyadavguru@gmail.com, asfgpr@gmail.com`,
            subject: subject,
            text: `Sender's Username: ${username}\nSender's Email: ${email}\n\n Message: ${message}`
        };

        transporter.sendMail(mailToUser, function (error, info) {
            if (error) {
                console.log(error);
                return reject({ message: 'An error occurred' });
            }

            transporter.sendMail(mailToYou, function (error, info) {
                if (error) {
                    console.log(error);
                    return reject({ message: 'An error occurred' });
                }
            });

            return resolve({ message: 'Email sent successfully' });
        });
    });
}

app.post("/sendemail", (req, res) => {
    const { username, email, subject, message } = req.body;
    sendEmail(username, email, subject, message)
        .then((response) => res.send(response.message))
        .catch((error) => res.status(500).send(error.message));
});

app.listen(port, () => {
    console.log(`nodemailer is listening on http://localhost:${port}`);
});
