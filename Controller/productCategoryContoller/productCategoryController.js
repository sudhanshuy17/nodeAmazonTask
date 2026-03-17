const connection = require("../../Config/db")

// view product category
const viewCategory = (req, res) =>{
    const query = "select * from productcategory"
    connection.query(query,function(err, result){
        if(err){
            return res.status(500).send({"Error": err.message})
        }
        res.send(result)
    })
}

// create product category
const createCategory = (req, res) =>{
    const query = "insert into productcategory (cname) values (?)"
    const data = req.body.cname

    connection.query(query,data,function(err, result){
        if(err){
            return res.status(500).send({"Error":err.message})
        }
        res.send(result)
    })
}

// update category by id

const updateCategory = (req, res) =>{
    const query = "update productcategory set cname = ? where cid = ?"
    const data = [req.body.cname, req.body.cid]

    connection.query(query,data,function(err, result){
        if(err){
            return res.status(500).send({"Error":err.message})
        }
        res.send(result)
    })
}


// delete category by id
const deleteCategory = (req, res) =>{
    const query = " delete from productcategory where cid = ?"
    const id = req.params.cid
    connection.query(query, [id], function(err, result){
        if(err){
            return res.status(500).send({error: err.message})
        }
        res.send(result)
    })
}

module.exports = {viewCategory, createCategory, updateCategory, deleteCategory}