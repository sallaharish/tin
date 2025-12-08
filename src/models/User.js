const mongoose = require('mongoose');
const {Schema} = mongoose;
const userSchema = Schema({
    firstName: {
        type: String, 
        required: true,
        minLength:4,
        maxLength:100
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
        lowercase: true,
        trim:true
    },
    password: { 
        type: String,
        required: true,
    },
    gender: {
        type: String,
        required: true,
        validate(value){
            if(!["male","female","others"].includes(value)){
                throw new Error("Gender data is not valid");
            }
        }

    },
    age: {
        type: Number,   
        required: true,
        min:18,
    },
    city: { 
        type: String,
        required: true,
    },     
    photoUrl:{
        type: String, 
        defautlt:"https://ongcvidesh.com/wp-content/uploads/2019/08/dummy-image.jpg" 
    } ,
    about:{
        type:String,
        default:"i am full stack developer"
    }  ,
    skills:{
        type:[String]
    }  
}
,{
    timestamps:true
})
const User = mongoose.model('User', userSchema);
module.exports = User;  