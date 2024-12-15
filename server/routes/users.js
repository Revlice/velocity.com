//KULLANICI ROUTE'ları
const User = require('../models/users');
const express = require('express');
const router = express.Router();

//Kullanıcıları getirme
router.get("/users",async(req,res)=>{
    try{
        const users = await User.find();
        res.status(200).json(users);
    }catch(err){
        res.status(500).json({message:"Sunucu Hatası",error:err.message});
    }
});
//Kullanıcıyı ID'ye göre getirme
router.get("/users/:id",async(req,res)=>{
    try{
        const user = await User.findById(req.params.id);
        if(!user){
            return res.status(404).json({message:"Kullanıcı Bulunamadı"});
        }
        res.status(200).json(user);
    }catch(err){
        res.status(500).json({message:"Sunucu Hatası",error:err.message});
    }
});

//Yeni bir kullanıcı oluşturma
router.post("/users",async(req,res)=>{
    const {name,mail,password,profileImage,role,status} = req.body;

    if(!name || !mail || !password ){
        return res.status(400).json({message:"Ad,e-posta ve şifre gereklidir!"});
    }
    try{
        //E-posta kontrol
        const existingUser = await User.findOne({mail});
        if(existingUser){
            return res.status(400).json({message:"Bu e-posta zaten kullanılıyor!"});
        }
        //yeni kullanıcı oluşturma
        const newUser = new User({name,mail,password,profileImage,role,status});
        await newUser.save();
        res.status(201).json({message:"Kullanıcı başarıyla oluşturuldu",user:newUser})
    }catch(err){
        res.status(500).json({message:"Sunucu hatası",error:err.message});
    }

});

//Kullanıcıy ID'ye göre güncelleme
router.put("/users/:id",async(req,res)=>{
    const {name,mail,password,profileImage,role,status} = req.body;

    try{
        const updatedUser = await User.findByIdAndUpdate(req.params.id,
            {name,mail,password,profileImage,role,status},
            {new:true,runValidators:true})

        if(!updatedUser){
            return res.status(404).json({message:"kullanıcı bulunamadı"});
        }
        return res.status(200).json({message:"Kullanıcı başarıyla güncellendi",user:updatedUser})

    }catch(err){
        return res.status(500).json({message:"Sunucu hatası",error:err.message});
    }
});

//Kullanıcı ID'ye göre silme
router.delete("/users/:id",async(req,res)=>{
    try{
        const deletedUser = await findByIdAndDelete(req.params.id);
        if(!deletedUser){
            return res.status(404).json({message:"Kullanıcı bulunamadı"});
        }
        res.status(200).json({message:"Kullanıcı başarıyla silindi"});
    }catch(err){
        res.status(500).json({ message: 'Sunucu hatası', error: err.message });
    }
})
module.exports = router;