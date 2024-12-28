const express = require("express");
const User = require("../models/users"); // models yolu doğru olmalı
const bcrypt = require("bcryptjs");
const router = express.Router();

// Create User
router.post("/register", async (req, res) => {
    const { name, email, password, role } = req.body;

    try {
        // kullanıcı var mı?
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "E-posta zaten kullanılıyor" });
        }

        // şifreyi hashleme
        const hashedPassword = await bcrypt.hash(password, 10);

        // yeni kullanıcı oluşturma
        const newUser = new User({
            name, email, password: hashedPassword, role:    "user" // varsayılan olarak user atanır
        });
        await newUser.save();
        res.status(201).json({ message: "Kullanıcı başarıyla oluşturuldu" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Bir hata oluştu" });
    }
});

//kullanıcı giriş yapma
router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    try {
        // Kullanıcıyı email ile bul
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Kullanıcı bulunamadı" });
        }

        // Hashlenmiş şifreyi karşılaştır
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Şifre hatalı" });
        }

        // Başarılı giriş
        res.status(200).json({ message: "Başarıyla giriş yaptınız!", user });
    } catch (err) {
        console.error(err); // Hata değişkeni düzeltildi
        res.status(500).json({ message: "Giriş sırasında bir hata oluştu." });
    }
})

// Bütün kullanıcıları getirme
router.get("/users", async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Kullanıcıları listeleme hatası" });
    }
});

// ID'ye göre kullanıcı getirme
router.get("/users/:id", async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "Kullanıcı bulunamadı" });
        }
        res.status(200).json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Kullanıcıyı bulma hatası" });
    }
});

// Güncelleme
router.put("/users/:id", async (req, res) => {
    const { name, email, password, role } = req.body;

    try {
        // kullanıcıyı bul
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "Kullanıcı bulunamadı" });
        }

        // şifre güncelleme
        if (password) {
            user.password = await bcrypt.hash(password, 10);
        }
        user.name = name || user.name;
        user.email = email || user.email;
        user.role = role || user.role;

        await user.save();
        res.status(200).json({ message: "Kullanıcı başarıyla güncellendi" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Kullanıcı güncelleme hatası" });
    }
});

// Kullanıcı silme
router.delete("/users/:id", async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "Kullanıcı bulunamadı" });
        }
        res.status(200).json({ message: "Kullanıcı başarıyla silindi" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Kullanıcı silme hatası" });
    }
});

module.exports = router;
