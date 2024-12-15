const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
    },
    description:{
        type:String,
        required:true,
        trim:true,
    },
    price:{
        type:Number,
        required:true,
        min:0 //fiyat negatif olamaz
    },
    image:{
        type:String,
        required:true,
    },
    stock:{
        type:Number,
        required:true,
        min:0,
        default:1
    },
    reviews: [{
        user: {
            type: mongoose.Schema.Types.ObjectId, // Kullanıcı ID'si
            ref: 'User', // Kullanıcı modeline referans
            required: true
        },
        rating: {
            type: Number,
            required: true,
            min: 1, // Minimum puan
            max: 5  // Maksimum puan
        },
        comment: {
            type: String,
            required: false
        },
        createdAt: {
            type: Date,
            default: Date.now
        }
    }],
    createdAt: {
        type: Date,
        default: Date.now // Ürün oluşturulma tarihi
    }
});


const Product = mongoose.model('Product', productSchema);
module.exports = Product;