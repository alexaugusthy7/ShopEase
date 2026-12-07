import Order from '../models/Order.js'
import nodemailer from 'nodemailer'

export const createOrder = async (req, res) => {
    try {
        const {
            fullName,
            email,
            phone,
            address,
            products,
            totalAmount,
            paymentMethod,
            paymentStatus,
            paymentId
        } = req.body

        const userId = req.user.id

        const newOrder = new Order({
            fullName,
            email,
            phone,
            address,
            products,
            totalAmount,
            paymentMethod,
            paymentStatus,
            paymentId,
            userId
        })

        const savedOrder = await newOrder.save()

        // Send order confirmation email
        try {
            const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: process.env.SMTP_EMAIL,
                    pass: process.env.SMTP_APP_PASSWORD
                }
            })

            const productList = savedOrder.products.map(product => `
                <li>
                    ${product.name} -
                    Quantity: ${product.quantity} -
                    Price: ₹${product.price}
                </li>
            `).join('')

            await transporter.sendMail({
                from: `"ShopEase" <${process.env.SMTP_EMAIL}>`,
                to: savedOrder.email,
                subject: 'ShopEase - Order Confirmation',
                html: `
                    <h2>Thank you for shopping with ShopEase!</h2>

                    <p>Hello ${savedOrder.fullName},</p>

                    <p>Your order has been successfully placed.</p>

                    <h3>Order Details</h3>

                    <p><strong>Order ID:</strong> ${savedOrder._id}</p>

                    <ul>
                        ${productList}
                    </ul>

                    <h3>Total Amount: ₹${savedOrder.totalAmount}</h3>

                    <p>
                        <strong>Payment Method:</strong>
                        ${savedOrder.paymentMethod}
                    </p>

                    <p>
                        <strong>Payment Status:</strong>
                        ${savedOrder.paymentStatus}
                    </p>

                    <h3>Delivery Address</h3>

                    <p>${savedOrder.fullName}</p>
                    <p>${savedOrder.phone}</p>
                    <p>${savedOrder.address}</p>

                    <p>We hope to see you again!</p>

                    <h3>ShopEase</h3>
                `
            })

            console.log('Order confirmation email sent')

        } catch (emailError) {
            console.error(
                'Order saved, but email failed:',
                emailError.message
            )
        }

        res.status(201).json({
            message: 'Order placed successfully!',
            order: savedOrder
        })

    } catch (error) {
        res.status(500).json({
            message: 'Failed to place order',
            error: error.message
        })
    }
}

export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 })

        res.status(200).json(orders)
    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch orders',
            error: error.message
        })
    }
}
export const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user.id })
            .sort({ createdAt: -1 })

        res.status(200).json(orders)
    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch your orders',
            error: error.message
        })
    }
}

export const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body

        const allowedStatuses = [
            'Pending',
            'Processing',
            'Shipped',
            'Delivered',
            'Cancelled'
        ]

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid order status'
            })
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        )

        if (!order) {
            return res.status(404).json({
                message: 'Order not found'
            })
        }

        res.status(200).json({
            message: 'Order status updated successfully',
            order
        })

    } catch (error) {
        res.status(500).json({
            message: 'Failed to update order status',
            error: error.message
        })
    }
}
