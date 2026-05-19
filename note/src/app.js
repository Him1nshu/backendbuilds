const express=require("express")

const app=express()
app.use(express.json())


const notemodel=require("./models/notemodel.js")

const notes=[]


app.post('/notes',async (req,res)=>{
    const data=(req.body)
    await notemodel.create({
        title:data.title,
        description:data.description
    })
    res.status(201).json({message:"the note is added"})
})

// notemodel.findOne({
// titel:"t1"})
app.get('/notes',async (req,res)=>{
    const allnotes=await notemodel.find()
    res.status(200).json({
        message:"all notes are",
        notes:allnotes
    })
})

app.delete('/notes/:id',async(req,res)=>{
    const id=req.params.id
    await notemodel.findOneAndDelete({
        _id:id
    })
    res.status(200).json({message:"deleted succesfully"})
})

app.patch('/notes/:id',async (req,res)=>{
    const id=req.params.id
    const newdesc=req.body.description
    const newtit=req.body.title
    await notemodel.findOneAndUpdate(
        {_id:id},
        {description:newdesc}
)
    await notemodel.findOneAndUpdate(
        {_id:id},
        {title:newtit}
)
 
    res.status(200).json({message:"updated succesfully"})
})



module.exports=app