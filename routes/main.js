// Create a new router
const express = require("express");
const router = express.Router();

// Define our data
var shopData = {shopName: "Hungry 33", 
    productCategories:["Beer", "Wine", "Soft Drinks", "Hot Drinks"],

    shops: [
        {
            location: "Stratford City",
            manager: "Amina A.",
            address: "23 Westfield"
        },
        {
            location: "New Cross",
            manager: "Bruce B.",
            address: "45 High Street"
        },
        {
            location: "Camden",
            manager: "Cevin C.",
            address: "67 Arlington Road"
        }
    ]
}

// Handle our routes
router.get('/',function(req,res){
    res.render('index.ejs', shopData);
});
 
router.get("/about", (req, res) => {
    res.render("about.ejs", shopData);
}); 

router.get("/search", (req, res) => {
    res.render("search.ejs", shopData);
}); 

router.get('/search_result', function (req, res) {
    // TODO: search in the database
    res.send("You searched for " + req.query.search_text + " in " + req.query.category);
});

router.get("/register", (req,res) => {
    res.render("register.ejs",  shopData); 
}); 
 
router.post("/registered", (req,res) => { 
    res.send(' Hello '+ req.body.first + ' '+ req.body.last +' you are now registered!. We will send an email at you at '+ req.body.email);
});

router.get('/survey', (req, res) => {
    res.render('survey.ejs', shopData);
})

router.post('/survey_submitted', (req, res) => {
    res.render("survey_result.ejs", {
        shopName: shopData.shopName,
        productCategories: shopData.productCategories,
        survey: req.body
      });
})

// Export the router object so index.js can access it
module.exports = router;
