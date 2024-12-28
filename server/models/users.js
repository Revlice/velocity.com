const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
    },
    email:{
        type:String,
        required:true,
        unique:true, //benzersiz olmasını sağlar
        trim:true,
        lowercase:true, // küçük harfe dönüştürür
    },
    password:{
        type:String,
        required:true,
        minlength:6 //minimum şifre uzunluğu
    },
    role: {
        type: String,
        required: true,
        enum: ["user", "admin"], // Yalnızca 'user' ve 'admin' geçerli
        default: "user", // Varsayılan olarak 'user' rolü atanır
    },
},{timestamps:true})
const User = mongoose.model("User", userSchema);

module.exports = User;