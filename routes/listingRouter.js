const express=require('express');
const router=express.Router();
const ExpressError=require("../utils/ExpressError.js");
const mongoose = require("mongoose");
const listing =require('../Models/listings.js');
const Review =require('../Models/review.js');
const {isloggedin}=require("../middleware/isLoggedin.js");

//Index route
router.get('/',async(req,res)=>{
    const alllistings=await listing.find({});
    
    // req.flash('inf','listing accessed successfully!');
    // console.log(req.flash('inf'));
    
    res.render("./listings/index.ejs",{alllistings});

})
//Create route
router.get("/new",isloggedin,async(req,res)=>{
   
     res.render("./listings/new.ejs");
})


//Create-Postroute
router.post('/new',async(req,res,next)=>{
     try{
        let {title,desciption,price,location,country}=req.body;
        const newListing=new listing(req.body);
        await newListing.save();
        req.flash('success','listing created successfully!');
        
        res.redirect('/listings');}
    catch(err){
        req.flash('error','something went wrong');
        console.log(err.name, err.message);
        console.log(err);
        next(err); } 
})
//show route
router.get('/:id',async(req,res)=>{
    let id=req.params.id;
    let listingOne=await listing.findById(id).populate("reviews");
    console.log(listing);
    res.render("./listings/show.ejs",{listingOne});

})

//Delete Route
router.post('/:id',async(req,res)=>{
    let {id}=req.params;
    await listing.findByIdAndDelete(id);
    req.flash("success","Listing Deleted!")
    res.redirect("/listings");
})

module.exports=router;