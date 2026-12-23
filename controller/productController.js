const products = require('../models/productModel')

//add product
exports.addProductController = async (req, res) => {
    console.log("inside addProductController")
    console.log(req.body)  

    const { name, price, description, category, quantity } = req.body

    try {
        const newProduct = await products.create({
            name, price, description, category, quantity
        })

        res.status(201).json(newProduct)

    } catch (error) {
        res.status(500).json(error)
    }
}


//get all products
exports.getAllProductsController = async (req, res) => {
    console.log("inside getAllProductsController")

    try {
        const allProducts = await products.find()

        res.status(200).json(allProducts)

    } catch (error) {
        res.status(500).json(error)
    }
}


//update product
exports.updateProductController = async (req, res) => {
    console.log("inside updateProductController")

    const { id } = req.params
    const { name, price, description, category, quantity } = req.body

    try {
        const updatedProduct = await products.findByIdAndUpdate(
            { _id: id },
            { name, price, description, category, quantity },
            { new: true }
        )

        res.status(200).json(updatedProduct)

    } catch (error) {
        res.status(500).json(error)
    }
}


//delete product
exports.deleteProductController = async (req, res) => {
    console.log("inside deleteProductController")

    const { id } = req.params

    try {
        const deletedProduct = await products.findByIdAndDelete({ _id: id })

        res.status(200).json(deletedProduct)

    } catch (error) {
        res.status(500).json(error)
    }
}