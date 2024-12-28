const mongoose = require('mongoose');

const db = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB Bağlantısı Başarılı!');
    } catch (error) {
        console.error('MongoDB bağlantısında bir hata oluştu!', error.message);
        process.exit(1);
    }
};

module.exports = db;
