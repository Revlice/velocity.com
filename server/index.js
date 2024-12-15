const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const dotenv= require('dotenv').config();
const db = require('./config/db');
const app = express();

//middlwares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
//MongoDB Bağlantısı
db();

//routes
app.get("/",(req,res)=>{
    res.json({message:"backend api çalışıyor"});
});

const PORT=process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Sunucu localhost:${PORT} portunda dinleniyor`);
});
