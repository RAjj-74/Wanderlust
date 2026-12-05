const express = require('express');
const router = express.Router();
const User = require("../Models/user.js");
const passport = require('passport');
const { saveRedirectUrl } = require('../middleware/isLoggedin.js');

router.get('/signup', async (req, res) => {
    res.render("./listings/user.ejs");
})


router.post("/signup", async (req, res, next) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);

        req.login(registeredUser, (err) => {
            if (err) return next(err);
            req.flash("success", "Welcome to Wanderlust!");
            res.redirect("/listings");
        });
    } catch (err) {
        req.flash("error", err.message);
        res.redirect("/signup");
    }
});
router.get('/login', (req, res) => {
    res.render('./listings/login.ejs');
})
router.post(
    '/login',
    saveRedirectUrl,
     passport.authenticate('local', { failurerRedirect: '/login', failureFlash: true, }),
     (req, res) => { req.flash("success","Welcome to Wanderlust!You are logged in!");
        res.redirect(res.locals.redirectUrl || "/listings");
   
})
router.get("/logout",(req,res,next)=>{
    req.logout((err)=>{
        return next(err);
    });
    req.flash("success","logged you out!");
    res.redirect("/listings");

})

module.exports = router;
