const express = require("express")
const customerRouter = express.Router()


const {viewCustomers, viewCustomerById, register, updateCustomerEmail, deleteCustomer, updateCustomerPass} = require("../../Controller/customerController/customerController")
const {customerValidator} = require('../../Controller/customerController/customerValidation')
customerRouter.get('/view-customers', viewCustomers)
customerRouter.get('/view-customer-by-id/:c_id',viewCustomerById)
customerRouter.post('/register-user',customerValidator, register)
customerRouter.patch('/update-email/:c_id', updateCustomerEmail)
customerRouter.patch('/update-customer-pass/:c_id', updateCustomerPass)
customerRouter.delete('/delete-customer/:c_id', deleteCustomer)
module.exports = customerRouter