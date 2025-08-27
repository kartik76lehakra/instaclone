const mongoose = require('mongoose')

const Post= mongoose.Schema({

picture:String,
user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'users'
},
date:{
    type:Date,
    default:Date.now
},
caption:String,
likes:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'users'
}
})


module.exports= mongoose.model('posts', Post)