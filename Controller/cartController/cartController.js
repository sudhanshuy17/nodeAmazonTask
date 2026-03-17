const connection = require("../../Config/db")


// get customers
const viewCart = (req, res) => {
  const query = "select * from cart;";
  connection.query(query, function (err, result) {
    if (err) {
      return res.status(500).send({ error: err.message });
    }
    res.send(result);
  });
};


// add to cart
const addCart = (req, res) => {
  const {customer_id, pid, qty}= req.body;

  try {
    const query =
      "INSERT INTO cart (customer_id, pid, qty) values(?,?,?)";

    connection.query(
      query,
      [customer_id, pid, qty],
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

// cart items by id
const viewCartById = (req, res) => {
    const id = req.params.cid;
    const query = "SELECT * FROM cart WHERE customer_id = ?";
   
    connection.query(query, [id], function(err, result){
        if(err){
            console.log("Error", err.message);
            return res.status(500).send({error: err.message});
        }
        res.send(result);
    });
};

// update cart by id
const updateCart = (req, res) =>{
    const query = "update cart set pid = ?, qty = ? where customer_id = ?"
    const data = [req.body.pid, req.body.qty, req.params.cid]

    connection.query(query,data, function(err, result){
        if(err){
            console.log("Error", err.message)
            return res.status(500).send({error: err.message})
        }
        res.send(result)
    })
}

// empty cart by customer id (delete)
const emptyCart = (req, res) =>{
    const query = "DELETE FROM cart WHERE customer_id = ?"
    const id = req.params.cid
    connection.query(query, [id], function(err, result){
        if(err){
            return res.status(500).send({error: err.message})
        }
        res.send(result)
    })
}
module.exports = {viewCart, addCart, viewCartById, updateCart, emptyCart}

