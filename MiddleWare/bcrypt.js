const express = require("express");
const app = express();//creates an instance of an express application
const bcrypt = require("bcrypt");// imports the bycrypt library for pasword hashing

app.use(express.json());//Middleware tO parse incoming json requests
app.get("/", (req, res)=>{ // define the route handler for Get request to the root URL ("/")
    res.send("Welcome to homepage");
});

//This empty object stores the requuired user details.
//it is temporrary bcz the data is stord in summary not in a database such as MySQL or MongoDB. 
let user = {};

//async allows us to use await inside this function
//we need it bcz bcrypt.hash() works asynchronusly(takes time)

app.post("/register", async(req, res) => {
    const {email, password} = req.body;

    user = {
        useremail: email,
        //Store the email entered by the user

        //convert the original pass into hash
        
        userpassword: await bcrypt.hash(password, 10)
    };

    res.send('${JSON,stringfy(user)} registered successfully');
    console.log("user registered succcessfully");

});

app.post("/login", async(req, res) => {
    const 
})