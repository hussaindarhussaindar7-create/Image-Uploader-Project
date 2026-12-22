import express from 'express'
import mongoose from 'mongoose'
import multer from 'multer'
import path from 'path'


try { process.loadEnvFile(); } catch {} const app = express()

import {v2 as cloudinary} from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

mongoose.connect(
   process.env.MONGO_URI,{
    dbName: "Nodejs_Mastery_Course" 
   }
   
).then(()=> console.log("MongoDb Connected Successfully...!"))
.catch((err) => console.log(err));


//rendering the ejs file
app.get('/', (req, res) =>{
    res.render('index.ejs', {url: null})
})

const storage = multer.diskStorage({
    destination: './public/uploads',
    filename: function(req, file, cb){
        const uniqueSuffix = Date.now() + path.extname(file.originalname);
        cb(null, file.fieldname + "-" + uniqueSuffix)
    }
})

const upload = multer({
    storage: storage
})

const imageSchema = new mongoose.Schema ({
    filename: String,
    public_id: String,
    imageUrl: String
})

const File = mongoose.model("cloudinary", imageSchema)

app.post('/upload', upload.single('file'), async(req, res) => {
    const file = req.file.path

    const cloudinaryRes = await cloudinary.uploader.upload(file, {
        folder: "NodeJs_Mastery_Course"
    })

    // save to database
    const db = await File.create({
        filename: file.originalname,
        public_id: cloudinaryRes.public_id,
        imgUrl: cloudinaryRes.secure_url,
    })

    res.render('index.ejs', {url: cloudinaryRes.secure_url})
    // res.json({
    //     message: 'File Uploaded',  cloudinaryRes
    //      })
})
const port = 3000
app.listen(port, () => {
    console.log(`Your server is running on the port${port}`)
})
