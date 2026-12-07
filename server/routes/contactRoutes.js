
import express from 'express'
import nodemailer from 'nodemailer'

const router = express.Router()

router.post('/', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body

        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                message: 'Please fill in all fields.'
            })
        }

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.SMTP_EMAIL,
                pass: process.env.SMTP_APP_PASSWORD
            }
        })

        await transporter.sendMail({
            from: `"ShopEase Contact" <${process.env.SMTP_EMAIL}>`,
            to: process.env.SMTP_EMAIL,
            replyTo: email,
            subject: `ShopEase Contact: ${subject}`,
            text: `
Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
            `
        })

        res.status(200).json({
            message: 'Your message has been sent successfully!'
        })

    } catch (error) {
        console.error('Contact form error:', error)

        res.status(500).json({
            message: 'Unable to send your message. Please try again.'
        })
    }
})

export default router
