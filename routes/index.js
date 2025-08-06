const express = require('express')
const  {createUser, listUser, updateUser, deleteUser} = require('../controller/Usercontroller.js')
const router = express.Router()

router.get("/",(req,res)=>{
    res.send("Hello from the router")
})

router.post("/add-user", createUser)

router.get("/list-users",listUser)

router.put("/update-users/:id",updateUser)

router.delete("/delete-user/:id", deleteUser)

module.exports = router