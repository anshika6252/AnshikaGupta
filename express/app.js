const a = require("express");
const app = a();

app.get("/", (req, res) => {
    res.send("Welcome to express");
});
app.get("/about",(req, res) => {
    res.send("this is the about page");
});
app.get("/user",(req, res) => {
    res.send("this is the user page");
});
app.listen(8080,() => {
    console.log("server is running on http://localhost:4000/ ");
});