const express = require('express');
const app = express();
require('dotenv').config();
const connection =  require('././src/config/database');
const user= require('././src/models/User');

app.use(express.json());

app.post('/signup', async (req, res) => {   

    const userobject = {
        firstName:"harish",
        lastName:"salla",
        emailId:"salla@gmail.com" ,
        password:"harish123",
        gender:"male",
        age:24,
        city:"hyd"
    };

    try {
        const newUser = new user(userobject);
        console.log("after addding the data ")
        await newUser.save();
        res.status(201).send({ message: 'User registered successfully', user: newUser });
    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).send({ message: 'Internal server error' });
    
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