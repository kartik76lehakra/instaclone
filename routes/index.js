var express = require('express');
var router = express.Router();
const usermodel= require('./users')
const passport= require('passport')
const localStrategy= require('passport-local');
const app = require('../app');
const upload = require('./multer')
const postmodel= require('./uploadpost')
passport.use(new localStrategy(usermodel.authenticate()))
// app.use(isloggedin())

router.get('/', function(req, res) {
  res.render('index', {footer: false});
});

router.get('/login', function(req, res) {
  res.render('login', {footer: false});
});

router.get('/feed',isloggedin, async function(req, res) {
  const postdata = await postmodel.find().populate('user')
  console.log(postdata)

  
  res.render('feed', {footer: true, post:postdata});
});

router.get('/profile',isloggedin , async function(req, res) {

const userdata = await usermodel.findOne({
  _id:req.user._id
}).populate('posts')

// console.log(userdata)
// console.log(userdata.posts)

  res.render('profile', {footer: true, user: userdata});
});

router.get('/search', function(req, res) {
  res.render('search', {footer: true});
});

router.get('/edit',isloggedin, function(req, res) {
  res.render('edit', {footer: true});
});

router.get('/upload',isloggedin, function(req, res) {
  //  const userdata= await usermodel.findOne({_id:req.user._id})
  
  res.render('upload', {footer: true});
});



router.post('/register', async(req,res)=>{

const userdata= new usermodel({
  username:req.body.username,
  name:req.body.name,
  email:req.body.email,
  // password:req.body.password
})
try{
usermodel.register(userdata,req.body.password).then(function(registereddata){
  passport.authenticate('local') (req,res, function(){
    console.log(registereddata)
     res.redirect('/profile')
  })
})
}catch(error)
{
  console.log(error)
}

})




router.post('/login', passport.authenticate('local', {
  successRedirect:"/profile",
  failureRedirect:'/login'
}),(req,res)=>{

})


router.get('/logout',(req,res,next)=>{

req.logout(function(error){
  if(error) return(next(err))
  console.log("loggedout")
  res.redirect('/login')
})

})

router.post('/edit',upload.single('ProfilePicture'), async function(req, res) {

  try{
  const userdata= await usermodel.findOneAndUpdate({_id:req.user._id}, {
        username:req.body.username,
        name:req.body.name,
        bio:req.body.Bio,
        profileimage:req.file.filename   
  },
  {new:true})

console.log(req.file.filename)

await userdata.save()
console.log(userdata)
res.redirect('/profile')
}
catch(error){
  console.log(error)
}


});





router.post('/upload', isloggedin,upload.single('postimage'),async function(req, res) {
  const postdata= await new postmodel({
    caption:req.body.caption,
    picture:req.file.filename,
    user:req.user._id
  }) 

  const userdata= await usermodel.findOne({
    _id:req.user._id
  })

  userdata.posts.push(postdata._id)

   try{
    await userdata.save()
    await postdata.save()
    console.log(userdata,postdata)
    res.redirect('/profile')
  
  }catch(error){
      colnsole.log(error)
    }

});


router.get('/username/:username',isloggedin,async function(req,res){

  const regex = new RegExp(`^${req.params.username}`,'i')
  const user = await usermodel.find({username: regex})

res.json(users)
})




function isloggedin (req,res,next){
if(req.isAuthenticated()) return next()
else res.redirect('/login')

}

module.exports = router;
