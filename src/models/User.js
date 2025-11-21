const mongoose = require('mongoose');
const {Schema} = mongoose;
const userSchema = Schema({
    firstName: {
        type: String, 
        
        
        required: true,
    },
    lastName: {
        type: String,

        type: String,   
        required: true,
    },
    emailId: {
        type: String,   
        required: true,
        unique: true,
    },
    password: { 
        type: String,
        required: true,
    },
    gender: {
        type: String,
        required: true,

    },
    age: {
        type: Number,   
        required: true,
    },
    city: { 
        type: String,
        required: true,
    },          
})
const User = mongoose.model('User', userSchema);
module.exports = User;  