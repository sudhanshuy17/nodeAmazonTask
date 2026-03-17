const joi = require('joi')


const customerSchema = joi.object({
    name : joi.string().required().max(50),
    mobile : joi.number().required().min(10).max(10),
    address : joi.number().required().max(100),
    password: joi.string().required().max(50),
    email : joi.string().email().required()
})

const customerValidator = (req, res, next) =>{
    const{error} = customerSchema.validate(req.body)
    if(error){
        return res.send('Invalid Request!')
    }
    next()
}

module.exports = {customerValidator}