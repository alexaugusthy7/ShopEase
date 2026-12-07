import Product from '../models/Product.js'

// Get all products
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find()

        res.status(200).json(products)

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch products',
            error: error.message
        })
    }
}
// Get a single product by ID
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            })
        }

        res.status(200).json(product)

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch product',
            error: error.message
        })
    }
}

// Create a new product
export const createProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body)

        res.status(201).json({
            message: 'Product created successfully',
            product
        })

    } catch (error) {
        res.status(500).json({
            message: 'Failed to create product',
            error: error.message
        })
    }
}
// Update a product
export const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            })
        }

        res.status(200).json({
            message: 'Product updated successfully',
            product
        })

    } catch (error) {
        res.status(500).json({
            message: 'Failed to update product',
            error: error.message
        })
    }
}

// Delete a product
export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(
            req.params.id
        )

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            })
        }

        res.status(200).json({
            message: 'Product deleted successfully'
        })

    } catch (error) {
        res.status(500).json({
            message: 'Failed to delete product',
            error: error.message
        })
    }
}