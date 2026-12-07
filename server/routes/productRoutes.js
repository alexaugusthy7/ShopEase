
import express from 'express'
import { protect } from '../middleware/authMiddleware.js'
import adminMiddleware from '../middleware/adminMiddleware.js'

import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} from '../controllers/productController.js'

const router = express.Router()

// Public: View products
router.get('/', getProducts)
router.get('/:id', getProductById)

// Admin only: Manage products
router.post('/', protect, adminMiddleware, createProduct)
router.put('/:id', protect, adminMiddleware, updateProduct)
router.delete('/:id', protect, adminMiddleware, deleteProduct)

export default router
