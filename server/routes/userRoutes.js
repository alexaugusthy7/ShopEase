
import express from 'express'
import User from '../models/User.js'

import {
    registerUser,
    loginUser,
    getUserProfile
} from '../controllers/userController.js'

import { protect } from '../middleware/authMiddleware.js'
import adminMiddleware from '../middleware/adminMiddleware.js'

const router = express.Router()

// Public routes
router.post('/register', registerUser)
router.post('/login', loginUser)

// Logged-in user
router.get('/profile', protect, getUserProfile)

// Admin only
router.get('/', protect, adminMiddleware, async (req, res) => {
    try {
        const users = await User.find().select('-password')

        res.status(200).json(users)
    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch users',
            error: error.message
        })
    }
})
router.delete('/:id', protect, adminMiddleware, async (req, res) => {
    try {
        if (req.user.id === req.params.id) {
            return res.status(400).json({
                message: 'You cannot delete your own account'
            })
        }

        const user = await User.findById(req.params.id)

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        await User.findByIdAndDelete(req.params.id)

        res.status(200).json({
            message: 'User deleted successfully'
        })
    } catch (error) {
        res.status(500).json({
            message: 'Failed to delete user',
            error: error.message
        })
    }
})

export default router
