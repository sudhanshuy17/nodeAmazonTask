const express = require("express")
const productRouter = express.Router()

const {viewProducts, viewProductById, addProduct, updateProductQty, deleteProduct} = require("../../Controller/productController/productController")

productRouter.get('/view-products', viewProducts)
productRouter.get('/view-product-by-id/:pid', viewProductById)
productRouter.post('/add-product',addProduct)
productRouter.post('/update-product-qty/:pid', updateProductQty)
productRouter.delete('/delete-product/:pid', deleteProduct)

module.exports = productRouter