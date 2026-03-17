const express = require("express")
require('dotenv').config()
const customerRouter = require("./Router/customerRouter/customerRouter")
const productCategoryRouter = require("./Router/productCategoryRouter/productCategoryRouter")
const cartRouter = require("./Router/cartRouter/cartRouter")
const productRouter = require("./Router/productRouter/productRouter")
const companyRouter = require("./Router/companyRouter/companyRouter")
port = 8001
const app = express()

app.use(express.json())

app.use('/',customerRouter)
app.use('/',productCategoryRouter)
app.use('/', cartRouter)
app.use('/',productRouter)
app.use('/',companyRouter)
app.listen(port, ()=>{
    console.log(`Server is started at port ${port}`)
})