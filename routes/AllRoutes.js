const express = require('express')
console.log("AllRoutes loaded")
const productController = require('../controller/productController')

const router = new express.Router()

//add product
router.post('/add-product', productController.addProductController)

//get all products
router.get('/all-products', productController.getAllProductsController)

//update product
router.put('/update-product/:id', productController.updateProductController)

//delete product
router.delete('/delete-product/:id', productController.deleteProductController)

module.exports = router  