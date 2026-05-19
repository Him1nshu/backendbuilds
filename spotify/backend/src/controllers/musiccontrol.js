const musicmodel=require('../models/musicmodel.js');
const jwt=require('jsonwebtoken');

const { uploadFile } = require("../services/storageservice.js");
const albummodel=require('../models/albummodel.js');

async function addMusic(req,res){
    const { title } = req.body;
    const file = req.file;

    const result = await uploadFile(file.buffer.toString('base64'))

    const music = await musicmodel.create({
        uri: result.url,
        title,
        artist: req.user.id,
    })

    res.status(201).json({
        message: "Music created successfully",
        music: {
            id: music._id,
            uri: music.uri,
            title: music.title,
            artist: music.artist,
        }
    })
}

async function createAlbum(req,res){
    const { title ,musics} = req.body;

    const album = await albummodel.create({
        title,
        artist: req.user.id,
        musics: musics
    })
    res.status(201).json({
        message: "Album created successfully",
        album: {
            id: album._id,
            title: album.title,
            artist: album.artist,
            musics: album.musics
        }
    })
}

async function getAllMusics(req,res){
    const musics = await musicmodel.find(); 
    res.status(200).json({  
        message: "Musics retrieved successfully",
        musics:musics
    });
}


module.exports={
    addMusic,
    createAlbum,
    getAllMusics
}   
