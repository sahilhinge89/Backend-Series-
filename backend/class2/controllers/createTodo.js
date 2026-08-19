const Todo = require('../models/Todo')

// define route handler

exports.createTodo = async((req,res) =>{
 try { 
    // extraction title and description
    const {title,description} = req.body;
    // create a new Todo Obj and insert in DB
    const response = await Todo.create({title,description});

    //send a json respone with a success flag 
 
    res.status(200).json(
        {
                success= true,
                data:response,
                message: "Entry Created Successfully"
        }
    )

}
 catch(error){
  console.error(err);
  console.log(err);
  res.status(500)
  .json({
    success: false,
    dat:"internal server error",
    message:err.message,
  })

 }
})