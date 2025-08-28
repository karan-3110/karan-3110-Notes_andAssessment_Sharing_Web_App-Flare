const mongoose=require('mongoose');

const userSchema= new mongoose.Schema({
    username: String,
    password: String,
    email: String,
    profilePic: {type:String},  // store URL or base64
    bio: String,         // short bio
});


module.exports= mongoose.model('User',userSchema);