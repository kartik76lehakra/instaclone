const mongoose = require('mongoose')
const plm= require('passport-local-mongoose')

mongoose.connect("mongodb://127.0.0.1:27017/Instagram")



const userschema= mongoose.Schema({

  username:String,
  name:String,
  email:String,
  password:String,
  profileimage:String,
  bio:String,
  posts:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"posts"
  }]
})

userschema.plugin(plm)


module.exports= mongoose.model('users',userschema)