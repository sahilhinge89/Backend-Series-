// server instanstiate 
const express = require("express");
const app = express();
 
// used to parse req.body in express 
const bodyParser = require('body-parser');
// Specifically parse json data & add it to the request.body obejct
app.use(bodyParser.json()); 
 
// activate the server on 3000 port 
app.listen(3000,()=>{
    console.log("Server is running port on . 3000");
})

// Routes
app.get('/',(req,res)=>{
    res.send("hello jee , kaise jo")
})

app.post("/api/cars", (req,res) =>{
     const {name, brand} = req.body;
     console.log(name)
     console.log(brand)
     res.send("Car submitted Succefully.")
})

// getting-started.js
const mongoose = require('mongoose');

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}
