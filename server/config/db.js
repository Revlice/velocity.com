const mongoose = require('mongoose');

const db = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL, {
            useUnifiedTopology: true,
            useNewUrlParser: true,
        });
        console.log("MongoDB Bağlantısı Başarılı");
    } catch (error) {
        console.error("MongoDB'ye bağlanırken bir hata oluştu", error);
    }
};

module.exports = db;
