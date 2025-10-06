const mongoose =require('mongoose');

const postSchema = new mongoose.Schema({
    image:String, //image is url hence string
    caption: String,
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
})

const postModel = mongoose.model('Post', postSchema)
module.exports = postModel;