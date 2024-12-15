const express = require('express');
const Product = require('../models/products');
const router = express.Router();

// 1. Tüm ürünleri getirme
router.get('/products', async (req, res) => {
    try {
        const products = await Product.find().populate('reviews.user', 'name mail');
        res.status(200).json(products);
    } catch (err) {
        res.status(500).json({ message: 'Sunucu hatası', error: err.message });
    }
});

// 2. Tek bir ürünü ID'ye göre getirme
router.get('/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('reviews.user', 'name mail');
        if (!product) {
            return res.status(404).json({ message: 'Ürün bulunamadı' });
        }
        res.status(200).json(product);
    } catch (err) {
        res.status(500).json({ message: 'Sunucu hatası', error: err.message });
    }
});

// 3. Yeni ürün oluşturma
router.post('/products', async (req, res) => {
    const { name, description, price, image, stock } = req.body;

    if (!name || !description || !price || !image) {
        return res.status(400).json({ message: 'Tüm alanlar zorunludur.' });
    }

    try {
        const newProduct = new Product({
            name,
            description,
            price,
            image,
            stock
        });

        await newProduct.save();
        res.status(201).json({ message: 'Ürün başarıyla oluşturuldu', product: newProduct });
    } catch (err) {
        res.status(500).json({ message: 'Sunucu hatası', error: err.message });
    }
});

// 4. Ürünü ID'ye göre güncelleme
router.put('/products/:id', async (req, res) => {
    const { name, description, price, image, stock } = req.body;

    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            { name, description, price, image, stock },
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({ message: 'Ürün bulunamadı' });
        }

        res.status(200).json({ message: 'Ürün başarıyla güncellendi', product: updatedProduct });
    } catch (err) {
        res.status(500).json({ message: 'Sunucu hatası', error: err.message });
    }
});

// 5. Ürünü ID'ye göre silme
router.delete('/products/:id', async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        if (!deletedProduct) {
            return res.status(404).json({ message: 'Ürün bulunamadı' });
        }

        res.status(200).json({ message: 'Ürün başarıyla silindi' });
    } catch (err) {
        res.status(500).json({ message: 'Sunucu hatası', error: err.message });
    }
});

// 6. Ürünlere inceleme ekleme
router.post('/products/:id/reviews', async (req, res) => {
    const { user, rating, comment } = req.body;

    if (!user || !rating) {
        return res.status(400).json({ message: 'Kullanıcı ve puan bilgileri zorunludur.' });
    }

    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Ürün bulunamadı' });
        }

        const review = {
            user,
            rating,
            comment
        };

        product.reviews.push(review);
        await product.save();

        res.status(201).json({ message: 'İnceleme başarıyla eklendi', product });
    } catch (err) {
        res.status(500).json({ message: 'Sunucu hatası', error: err.message });
    }
});

// 7. Ürünlere ait tüm incelemeleri getirme
router.get('/products/:id/reviews', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('reviews.user', 'name mail');
        if (!product) {
            return res.status(404).json({ message: 'Ürün bulunamadı' });
        }

        res.status(200).json(product.reviews);
    } catch (err) {
        res.status(500).json({ message: 'Sunucu hatası', error: err.message });
    }
});

module.exports = router;
