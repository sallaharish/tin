const express = require('express');
const app = express();
require('dotenv').config();
const connection =  require('././src/config/database');
const user= require('././src/models/User');
const User = require('././src/models/User');

app.use(express.json());

app.post('/signup', async (req, res) => {   

    let data = req.body



    try {
        const newUser = new user(data);
        console.log("after addding the data ")
        await newUser.save();
        res.status(201).send({ message: 'User registered successfully', user: newUser });
    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).send({ message: 'Internal server error' });
    
    }
});

app.get("/user", async(req,res)=>{
    let userEmail = req.body.emailId
    console.log(userEmail,"email");
    

    try{
       let result = await User.findOne({emailId:userEmail})
       if(result.length===0){
        res.status(400).send({message:"User Not Found"})
       }
       else{
        res.status(200).send({message:"user Found" , data:result})
       }
    }
    catch(err){
        res.status(400).send({message:"internal Server Error"})
    }
});

// for the feed apis 

app.get("/feed" , async(req,res)=>{
    try{
        let result  = await User.find({})
        console.log(result,"result");

        if(result.lenght===0){
            res.status(400).send({message:"users not found"})
        }

        res.status(200).send({meassage:"user found" , data:result})
    }
    catch(err){
         res.status(400).send({message:"internal Server Error"})
    }
})


// for deleting the api

app.delete("/delete", async (req, res) => {
    try {
        const userId = req.body.userid;

        // 1️⃣ Validate input
        if (!userId) {
            return res.status(400).send({ message: "User ID is required" });
        }

        

        // 3️⃣ Check if user exists
        const foundUser = await User.findById(userId);
        if (!foundUser) {
            return res.status(404).send({ message: "User not found" });
        }

        // 4️⃣ Delete user
        const result = await User.findByIdAndDelete(userId);

        return res.status(200).send({
            message: "User deleted successfully",
            deletedUser: result,
        });

    } catch (err) {
        console.error("Error:", err);
        return res.status(500).send({
            message: "Internal Server Error",
            error: err.message,
        });
    }
});



connection().then(() => {
    console.log('Database connected successfully');
    app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
}
);
}).catch((err) => {
    console.error('Database connection error:', err);
});




module.exports = app;