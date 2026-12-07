
import express from 'express'
import { protect } from '../middleware/authMiddleware.js'
import adminMiddleware from '../middleware/adminMiddleware.js'
import { updateOrderStatus } from '../controllers/orderController.js'

import {
    createOrder,
    getAllOrders,
    getMyOrders
} from '../controllers/orderController.js'

const router = express.Router()

// Customer places an order
router.post('/', protect, createOrder)

// Admin views all orders
router.get('/', protect, adminMiddleware, getAllOrders)

// Customer views their own orders
router.get('/my-orders', protect, getMyOrders)

// Admin updates order status
router.put('/:id/status', protect, adminMiddleware, updateOrderStatus)

export default router
