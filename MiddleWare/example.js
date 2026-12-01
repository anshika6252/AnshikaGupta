const express = require('express');
const app = express(); // creates an instance of the Express application    
app.use(express.json()); // Middleware to parse incoming JSON requests
const validationMiddleware = (req, res, next) => { // Custom middleware function for validation
    const { email, password } = req.body;
    if (!email || !password) {
        return res.send('Email and password are required' );
    }
    else if (email.includes('@') || !email.endsWith('.com')) {
        return res.send('Invalid email format');
    }
    else{
        console.log('Validation passed'); // Log a message indicating that validation has passed
        next();
    }
};