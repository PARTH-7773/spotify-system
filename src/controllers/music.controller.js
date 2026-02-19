const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const jwt = require("jsonwebtoken");
const {uploadFile} = require('../services/storage.service');
const { authArtist } = require("../middlewares/auth.middleware");




async function createMusic(req,res) {
    
    const {title} = req.body; 
    const file = req.file;

    const result = await uploadFile(file.buffer.toString('base64'));
    console.log(result);


    const music = await musicModel.create({
        uri: result.url,
        title,
        artist:req.user.id,
    });

    res.status(201).json({
        message:"Music created successfully.",
        music: {
            id: music._id,
            uri: music.uri,
            title: music.title,
            artist: music.artist,
        }
    })
}

async function createAlbum(req,res) {
    
    const {title , musics} = req.body;

    const album = await albumModel.create({
        title,
        artist:req.user.id,
        musics:musics,
    })


    res.status(201).json({
        message:"Album created successfully.",
        album:{
            id:album._id,
            title:album.title,
            artist:album.artist,
            musics:album.musics,
        }
    })   
}

async function getAllMusics(req,res) {
    
    const musics = await musicModel
        .find()
        .limit(2)
        .populate("artist","username")

    res.status(200).json({
        message:"Music fetched successfully",
        musics,
    })

}

async function getAllAlbum(req,res) {
    const album =await albumModel.find().select("title artist").populate("artist","username email")
    // console.log(album)   
    
    let albums = []

    album.forEach(item =>{
        // console.log(item.title);
        albums.push(({
            id:item._id,
            title:item.title,
            artist:{
                username:item.artist.username,
                email:item.artist.email
            }
        }))

        // console.log(albums);
        
    })
    res.status(200).json({
        message:"fetched all albums successfully",
        album,

    })
}

async function getAllAlbumById(req,res) {
    const albumId = req.params.albumId;

    const album = await albumModel.findById(albumId).populate("artist","username email ").populate("musics");
    // console.log(album);
    
    if (!album) {
        return res.status(400).json({message:"Not found."});
    }

    return res.status(200).json({
        message:"album fetched successfully",
        album:album
    });
}

async function updateAlbum(req,res) {
    const albumId = req.params.albumId;
    const data = req.body;
    
    const updateAlbum = await albumModel.updateOne(
        {_id:albumId},
        {title:data.title}
    )
    
    // console.log(updateAlbum.modifiedCount);   
    // console.log(updateAlbum);   

    if (updateAlbum.modifiedCount == 0) {
        return res.status(400).json({
            message:"Album are not available",
            albumId  
        })
    }

    res.status(200).json({ message:"album update success" })
}


async function deleteAlbum(req,res) {
    
    const {title} = req.body;

    const album = await albumModel.deleteOne(
        {title:title},
    );

    if (album.deletedCount == 0) {
        return res.status(400).json({message:"Not found.."})
    }

    // console.log(album)

    res.status(200).json({
        message:"album delete successfully",
        album
    })

}


module.exports = { createMusic , createAlbum , getAllMusics , getAllAlbum , getAllAlbumById , updateAlbum , deleteAlbum} 