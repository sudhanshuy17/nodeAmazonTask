const connection = require('../../Config/db')

// get products
const viewProducts = (req, res) => {
  const query = "select * from product;";
  connection.query(query, function (err, result) {
    if (err) {
      return res.status(500).send({ error: err.message });
    }
    res.send(result);
  });
};


// product by id
const viewProductById = (req, res) => {
    const id = req.params.pid;
    const query = "SELECT * FROM product WHERE pid = ?";
   
    connection.query(query, [id], function(err, result){
        if(err){
            console.log("Error", err.message);
            return res.status(500).send({error: err.message});
        }
        res.send(result);
    });
};

// add product
const addProduct = (req, res) => {
  const {pid, pname, qty, companyid} = req.body;
    const data = [pid, pname, qty, companyid];
  try {
    const query =
      "INSERT INTO product (pid, pname, qty, companyid) values(?,?,?,?)";

    connection.query(
      query,
      data,
      (err, result) => {
        if (err) {
          return res.status(500).send({ error: err.message });
        } else {
          res.send(result);
        }
      },
    );
  } catch (err) {
    return res.status(500).send({ error: err.message });
  }
};

// update product qty by pid
const updateProductQty = (req, res) =>{
    const query = "update product set qty = ? where pid = ?"
    const data = [req.body.qty, req.params.pid]

    connection.query(query,data, function(err, result){
        if(err){
            console.log("Error", err.message)
            return res.status(500).send({error: err.message})
        }
        res.send(result)
    })
}

// delete product
const deleteProduct = (req, res) =>{
    const query = "DELETE FROM product WHERE pid = ?"
    const id = req.params.pid
    connection.query(query, [id], function(err, result){
        if(err){
            return res.status(500).send({error: err.message})
        }
        res.send(result)
    })
}
module.exports = {viewProducts, viewProductById, addProduct, updateProductQty, deleteProduct}

