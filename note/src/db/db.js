const mongoose=require("mongoose")

async function connectDb(){
    await mongoose.connect("mongodb+srv://thisischeap12_db_user:7Sb73ama3IRaw64A@clustpost.ivwvgol.mongodb.net/postpost");
    console.log("DB connected")
}

module.exports=connectDb;

//7Sb73ama3IRaw64A