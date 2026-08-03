console.log("JavaScript Loaded!");
function addMovie(){ //block of code runs only when we call it
    let url = document.getElementById("movieUrl").value;// let = create a var, document = whole web page , movieurl = in html have a id ,find element whose id is movieurl
    //value = "Give me whatever the user typed."
    let name = document.getElementById("movieName").value;
    let rating = document.getElementById("movieRating").value;

    if(url === "" || name === "" || rating ==="")//this checks if the user leave any input empty
        {
        alert("Please fill all 3 fields!");//shows alert pop up
        return;//without return program will continue to create movie card
    }
let div = document.getElementById("movieContainer");
//append a new movie card using innerHTML +=
//innerHTML = keeps the old card and adds the new one at the end, if we used = only it will remove previos cards
div.innerHTML += ` 
<div class = "movie-card">
<img src="${url}" alt="${name}">
<h3>${name}</h3>
<p>${rating} / 10</p>
</div>
`;

document.getElementById("movieUrl").value = "";
document.getElementById("movieName").value = "";
document.getElementById("movieRating").value = "";
//These lines clear the input boxes after the movie card has been added.
}