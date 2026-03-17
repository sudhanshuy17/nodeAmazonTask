const express = require("express")
const cartRouter = express.Router()


const {viewCart, addCart, viewCartById, updateCart, emptyCart} = require("../../Controller/cartController/cartController")

cartRouter.get('/view-cart',viewCart)
cartRouter.post('/add-cart',addCart)
cartRouter.get('/view-cart-by-id/:cid', viewCartById)
cartRouter.patch('/update-cart/:cid', updateCart)
cartRouter.delete('/empty-cart/:cid',emptyCart)

module.exports = cartRouter