const connection = require("../../Config/db");
const bcrypt = require("bcryptjs");
// get customers
const viewCustomers = (req, res) => {
  const query = "SELECT * FROM customer";
  connection.query(query, function (err, result) {
    if (err) {
      return res.status(500).send({ error: err.message });
    }
    res.send(result);
  });
};


// get customer by customer id 
const viewCustomerById = (req, res) => {
    const id = req.params.c_id;
    const query = "SELECT * FROM customer WHERE customer_id = ?";
   
    connection.query(query, [id], function(err, result){
        if(err){
            console.log("Error", err.message);
            return res.status(500).send({error: err.message});
        }
        res.send(result);
    });
};

// register user
const register = async (req, res) => {
  const { name, mobile, address, password, email } = req.body;

  try {
    const cleanEmail = email.trim().toLowerCase();
    const hashedPass = await bcrypt.hash(password.trim(), 10);
    const query =
      "INSERT INTO customer (name, mobile, address, password, email) values(?,?,?,?,?)";

    connection.query(
      query,
      [name, mobile, address, hashedPass, cleanEmail],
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



// update customer email

const updateCustomerEmail = (req, res) =>{
    const query = "update customer set email = ? where customer_id = ?";
    const data = [req.body.email, req.params.c_id]

    connection.query(query,data, function(err, result){
        if(err){
            console.log("Error", err.message)
            return res.status(500).send({error: err.message})
        }
        res.send(result)
    })
}

// update customer password

const updateCustomerPass =  async (req, res) =>{
    const query = "UPDATE CUSTOMER SET password = ? WHERE customer_id = ?"
    const pass = req.body.password
    const hashedPass = await bcrypt.hash(pass.trim(), 10);
    const data = [hashedPass, req.params.c_id]

    connection.query(query, data, function(err, result){
         if(err){
            console.log("Error", err.message)
            return res.status(500).send({error: err.message})
        }
        res.send(result)
    })
}

// delete customer by id
const deleteCustomer = (req, res) =>{
    const query = "DELETE FROM customer WHERE customer_id = ?"
    const id = req.params.c_id
    connection.query(query, [id], function(err, result){
        if(err){
            return res.status(500).send({error: err.message})
        }
        res.send(result)
    })
}
module.exports = { viewCustomers, register, updateCustomerEmail, viewCustomerById, deleteCustomer, updateCustomerPass};
