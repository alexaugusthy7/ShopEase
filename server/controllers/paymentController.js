
import razorpay from '../config/razorpay.js'
import crypto from 'crypto'

export const createPaymentOrder = async (req, res) => {
    try {
        const { amount } = req.body

        if (!amount || amount <= 0) {
            return res.status(400).json({
                message: 'Invalid payment amount'
            })
        }

        const options = {
            amount: Math.round(amount * 100),
            currency: 'INR',
            receipt: `receipt_${Date.now()}`
        }

        const order = await razorpay.orders.create(options)

        res.status(200).json({
            message: 'Payment order created successfully',
            order
        })

    } catch (error) {
        console.error('Payment order error:', error)

        res.status(500).json({
            message: 'Failed to create payment order'
        })
    }
}


export const verifyPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        } = req.body

        const generatedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(`${razorpay_order_id}|${razorpay_payment_id}`)
            .digest('hex')

        const isAuthentic = generatedSignature === razorpay_signature

        if (!isAuthentic) {
            return res.status(400).json({
                message: 'Payment verification failed'
            })
        }

        res.status(200).json({
            message: 'Payment verified successfully',
            paymentId: razorpay_payment_id,
            orderId: razorpay_order_id
        })

    } catch (error) {
        console.error('Payment verification error:', error)

        res.status(500).json({
            message: 'Payment verification failed'
        })
    }
}
