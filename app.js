if (process.env.NODE_ENV !== "production") require("dotenv").config();//Node doesn't read .env by itself. This line loads the values so process.env.SECRET and process.env.ATLAS_URL work. It's skipped on the live host, which provides its own values.
const express=require('express');
const PORT = process.env.PORT || 8080;
const app=express();
const path=require('path');
const mysql=require('mysql2');
const port=8080;
const mongoose = require("mongoose");
const listing =require('./Models/listings.js');
const Review =require('./Models/review.js');
const ejsmate=require('ejs-mate');
const ExpressError=require("./utils/ExpressError.js"); 
const session=require("express-session");
const flash = require('connect-flash');
const MongoStore = require("connect-mongo").default;


const User=require('./Models/user.js');
const passport=require("passport");
const LocalStrategy=require('passport-local');

const listingRouter=require('./routes/listingRouter.js');
const reviewRouter=require('./routes/reviewRouter.js');
const userRouter=require('./routes/userRouter.js');

app.engine('ejs', ejsmate);
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));

app.set("trust proxy", 1);

app.use(session({
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  store: MongoStore.create({ mongoUrl: process.env.ATLAS_URL, touchAfter: 24 * 3600 }),
  
  store: MongoStore.create({ mongoUrl: process.env.ATLAS_URL, touchAfter: 24 * 3600 }),
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  },
}));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req,res,next)=>{
    res.locals.success=req.flash('success');
    res.locals.error=req.flash('error');
    res.locals.currUser=req.user;
    next();
});

app.use('/',userRouter);
app.use("/listings",listingRouter);




main()
// .then((res)=>{console.log(res)})
// .catch((err)=>{console.log(err)});

async function main(){
      const connection=await mongoose.connect(process.env.ATLAS_URL);
}
// app.use("/listings/:id/reviews",reviewRouter);
// app.get('/demoUser',async(req,res)=>{
//     let user=new User(
//         {email:"rajbb@gmail.com",
//             username:"rajbb",
//         })
//     let registerUser=await User.register(user,"password");
//     res.send(registerUser);
// })


app.listen(PORT, function(){
    console.log("app is listening on port " + PORT);
});


// app.all("/{*splat}",(req,res,next)=>{
//     throw new ExpressError(404,"Page not found!");
    
// })
/*app.use((err, req, res, next) => {
    console.log(req.method, req.originalUrl, "->", err.message);
    let { statusCode = 500, message = "Something went wrong!" } = err;
    res.status(statusCode).send(message);
}); */
// Error Handling Middleware
/*app.use((err,req,res,next)=>{
   let {statusCode=500,message="Something went wrong!"}=err; 
   res.status(statusCode).send(message);
    // res.send("Error Occured");
})
*/
