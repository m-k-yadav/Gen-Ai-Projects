const postModel = require('../models/post.model');
const generateCaption = require('../service/ai.service');


async function createPostController(req, res){
    const file = req.file;
    console.log("File received: ",file)
    const base64Image =new Buffer.from(file.buffer).toString('base64');
    //console.log("Base64ImageFile: ",base64ImageFile)

    const caption = await generateCaption(base64Image);

    console.log("Generated Caption: ",caption);
    res.status(200).json({
        success:true,
        message:"Caption generated successfully",
        data: caption
    })
}

module.exports = {
    createPostController
}