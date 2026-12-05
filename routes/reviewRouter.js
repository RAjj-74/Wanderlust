const express=require('express');
const router=express.Router({mergeParams:true});//Otherwise "/listings/:id/reviews" this request fails as id parameter remains to app.js and does not get passed on to reviewRouter.js This generates error as router.get("/") executes as id parameter is undefined .refer to code.
const listing =require('../Models/listings.js');
const Review =require('../Models/review.js');

//reviews
//Post route
router.post("/",async(req,res)=>{
    let listingOne= await listing.findById(req.params.id);
    let newReview=new Review(req.body.review);

    listingOne.reviews.push(newReview);
    await newReview.save();
    await listingOne.save();
    req.flash("success","new Review added!"); 
    // res.render('/listings/show.ejs');
    res.redirect(`/listings/${listingOne._id}`);
    
})

module.exports=router;