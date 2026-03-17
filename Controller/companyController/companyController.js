const { func } = require('joi')
const connection = require('../../Config/db')

// view companies

const viewCompanies = (req, res) =>{
    const query = "select * from company"
    connection.query(query, function(err, result){
        if(err){
            return res.status(500).send({"Error": err.message})
        }
        res.send(result)
    })
}

// add company 
const addCompany = (req, res) =>{
    const query = "insert into company (company_name) values(?)"
    const data = req.body.company_name
    connection.query(query,[data],function(err, result){
        if(err){
            return res.status(500).send({"Error": err.message})
        }
        res.send(result)
    })
}

// update company by id
const updateCompany = (req, res) =>{
    const query = "update company set company_name = ? where company_id = ?"
    const data = [req.body.company_name, req.params.cid]
    connection.query(query,data,function(err, result){
        if(err){
            return res.status(500).send({"Error": err.message})
        }
        res.send(result)
    })
}

// delete company by id
const deleteCompany = (req, res) => {
    const query = "delete from company where company_id = ?"
    const id = req.params.cid
    connection.query(query,id,function(err, result){
        if(err){
            return res.status(500).send({"Error": err.message})
        }
        res.send(result)
    })
}

module.exports = {viewCompanies, addCompany, updateCompany, deleteCompany}