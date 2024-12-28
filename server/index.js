const express = require('express');
const cors = require("cors");
const dotenv = require("dotenv").config();
const db = require("./config/db");
const userRoutes = require("./routes/userRoutes");
//middlewares
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


//mongodb bağlantısı
db();

//user Route'u
app.use("/api",userRoutes);


app.get("/",(req,res)=>{
    res.send("Backend api çalışıyor");
});

PORT = process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log(`Sunucu localhost:${PORT} portunda dinleniyor`);
});
