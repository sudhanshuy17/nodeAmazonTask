const express = require("express")
const companyRouter = express.Router()

const {viewCompanies, addCompany, updateCompany, deleteCompany} = require('../../Controller/companyController/companyController')

companyRouter.get('/view-companies', viewCompanies)
companyRouter.post('/add-company',addCompany)
companyRouter.post('/update-company/:cid',updateCompany)
companyRouter.delete('/delete-company/:cid',deleteCompany)
module.exports = companyRouter
