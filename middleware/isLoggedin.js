module.exports.isloggedin=(req,res,next)=>{
     if(!req.isAuthenticated()){
      //redirect Url stored in req object
      req.session.redirectUrl=req.originalUrl;  
      req.flash("error","you need to log in first!");
       return res.redirect("/login");
    }
    next();
}
module.exports.saveRedirectUrl=(req,res,next)=>{
   if(req.session.redirectUrl){
      res.locals.redirectUrl=req.session.redirectUrl;
   }
   next();
};