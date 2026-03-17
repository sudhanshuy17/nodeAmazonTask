const express = require("express")
const productCategoryRouter = express.Router()

const {viewCategory, createCategory, updateCategory, deleteCategory} = require("../../Controller/productCategoryContoller/productCategoryController")

productCategoryRouter.get('/view-product-category', viewCategory)
productCategoryRouter.post('/create-category',createCategory)
productCategoryRouter.patch('/update-category/:cid',updateCategory)
productCategoryRouter.delete('/delete-category/:cid',deleteCategory)

module.exports = productCategoryRouter