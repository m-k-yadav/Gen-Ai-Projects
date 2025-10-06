const mongoose = require('mongoose') 


function connectDB(){
    mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log('connected to mongodb')
    })
    .catch((err)=>{
        console.error('error connecting to mongodb', err)
    })
}
module.exports = connectDB
