//importing the initializeApp method from another js file on the web
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.0.2/firebase-app.js";

//setting up a constant variable (never changes) with all of the database information Ok thanks bo
const firebaseConfig = {
    apiKey: "AIzaSyBIgYvPowZd3viGd7moLOUjAe92r3H4SlE",
    authDomain: "sictcccf.firebaseapp.com",
    databaseURL: "https://sictcccf-default-rtdb.firebaseio.com",
    projectId: "sictcccf",
    storageBucket: "sictcccf.appspot.com",
    messagingSenderId: "238921521038",
    appId: "1:238921521038:web:417620ad7630a3330276df"
  };

//initializing the firebase with our config
firebase.initializeApp(firebaseConfig);
//making a "database" variable to prevent typing firebase.database() every time
var database = firebase.database();

//https://stackoverflow.com/questions/610406/javascript-equivalent-to-printf-string-format
//modifying String's prototype in order to add python-like formatting - i love stack overflow
//literally making a function for the String class
if (!String.prototype.format) {
    String.prototype.format = function() {
        var args = arguments;
        return this.replace(/{(\d+)}/g, function(match, number) {
            return typeof args[number] != 'undefined' ?
                args[number] :
                match;
        });
    };
}

let favorites = []


//This is for the compact / casual layout, determines if the description is visible or not
let cardLayout = "casual";

//four functions for filtering
//script will run addAll() by default, but when a filter button is clicked it resets the body and uses an if statement to only pass in colleges,companies,etc to addCard()
async function addAll() {
    // call database category (reference) "Items" and on a changed value take a snapshot, then:
    database.ref("Items").on('value', (snapshot) => {
        //call the HTML document and get element with id "body-output" (body), set the HTML code to "" (resets the body to prevent duplication)
        document.getElementById("body-output").innerHTML = "";
        //constant data = snapshot.val() which makes snapshot a readable dictionary
        const data = snapshot.val();
        //variable items = the values of data, which is all of the individual dictionaries in the "Items" category on firebase - AKA each college/company
        var items = Object.values(data);
        //for each object "l" in items (each item with the weird looking names - each college/company)
        for (let l in items) {
            //pass each individual college/company (each dictionary) into addCard, which builds out the html
            addCard(items[l]);
            // let idkbro = items[l]
            //  console.log(idkbro["name"]+"-star")
        }
        //Fix for For loop addevent not working: https://stackoverflow.com/questions/36946159/adding-addeventlistener-in-loop-only-works-for-last-button THANK YOU SO MUCH
        for (let l in items){
            let currentCard = items[l]
            let cardStar = document.getElementById(currentCard["name"]+"-star")
            if (favorites.includes(l) == true){
               let starImage = document.getElementById(currentCard["name"]+"star-img")
               starImage.img = "image/star.png"
            }
            cardStar.addEventListener("click",() => {
                addFavorite(currentCard);
                console.log(favorites)
            })
        }
    })
}

//same function just with an if statement to only pass in colleges
function addColleges() {
    database.ref("Items").on('value', (snapshot) => {
        document.getElementById("body-output").innerHTML = "";
        const data = snapshot.val();
        var items = Object.values(data);
        for (let l in items) {
            if (items[l]["type"] === "College") {
                addCard(items[l]);
            }
        }
    });
}

function addFoyer() {
    database.ref("Items").on('value', (snapshot) => {
        document.getElementById("body-output").innerHTML = "";
        const data = snapshot.val();
        var items = Object.values(data);
        for (let l in items) {
            if (items[l]["area"] == 1) {
                addCard(items[l]);
            }
        }
    });
}

function addAssembly() {
    database.ref("Items").on('value', (snapshot) => {
        document.getElementById("body-output").innerHTML = "";
        const data = snapshot.val();
        var items = Object.values(data);
        for (let l in items) {
            if (items[l]["area"] == 2) {
                addCard(items[l]);
            }
        }
    });
}

function addAuto() {
    database.ref("Items").on('value', (snapshot) => {
        document.getElementById("body-output").innerHTML = "";
        const data = snapshot.val();
        var items = Object.values(data);
        for (let l in items) {
            if (items[l]["area"] == 3) {
                addCard(items[l]);
            }
        }
    });
}
function addConstruction() {
    database.ref("Items").on('value', (snapshot) => {
        document.getElementById("body-output").innerHTML = "";
        const data = snapshot.val();
        var items = Object.values(data);
        for (let l in items) {
            if (items[l]["area"] == 4) {
                addCard(items[l]);
            }
        }
    });
}
//same function just with an if statement to only pass in Companies

function addCompanies() {
    database.ref("Items").on('value', (snapshot) => {
        document.getElementById("body-output").innerHTML = "";
        const data = snapshot.val();
        var items = Object.values(data);
        for (let l in items) {
            if (items[l]["type"] === "Company") {
                addCard(items[l]);
            }
        }
    });
}
//same function just with an if statement to only pass in Military

function addMilitary() {
    database.ref("Items").on('value', (snapshot) => {
        document.getElementById("body-output").innerHTML = "";
        const data = snapshot.val();
        var items = Object.values(data);
        for (let l in items) {
            if (items[l]["type"] === "Military") {
                addCard(items[l]);
            }
        }
    });
}
//same function just with an if statement to only pass in Union 

function addUnions() {
    database.ref("Items").on('value', (snapshot) => {
        document.getElementById("body-output").innerHTML = "";
        const data = snapshot.val();
        var items = Object.values(data);
        for (let l in items) {
            if (items[l]["type"] === "Union") {
                addCard(items[l]);
            }
        }
    });
}
//same function but now that if it dosent pass the other ones it will pass it into the search bar and run this
// this one will check name interests and decs of then item
function addinterest(interest) {
    let content = false
    database.ref("Items").on('value', (snapshot) => {
        document.getElementById("body-output").innerHTML = "";
        const data = snapshot.val();
        var items = Object.values(data);
        for (let l in items) {
            // checks what you searched if its in the name interest areas and desc if it is add to add card else skip and check other one 
            if (items[l]["ia1"].toLowerCase() === interest || items[l]["ia2"].toLowerCase() === interest || items[l]["ia3"].toLowerCase() === interest || items[l]["ia4"].toLowerCase() === interest || items[l]["ia5"].toLowerCase() === interest || items[l]["name"].toLowerCase().includes(interest) || items[l]["desc"].toLowerCase().includes(interest)) {
                addCard(items[l]);
                content = true
            }

        }
        // if no results are found then show this page saying try anouther search
        if (content === false) {
            document.getElementById("body-output").innerHTML = "<h1 style=color:grey>Sorry, nothing found with that search.</h1><img width=15% src=https://creazilla-store.fra1.digitaloceanspaces.com/cliparts/1410400/rubber-duck-clipart-xl.png>";

        }
        document.getElementById("ui").value = "";
    });


}

function addFavoriteCards() {
    document.getElementById("body-output").innerHTML = "";
    for (let l in favorites) {
        addCard(favorites[l]);
    }
}

















//run addAll() by default and waits for it to finish befor anything else
await addAll();
//these are if statements or "onClickListeners" that listen for you to click on a button
document.getElementById("allbutton").onclick = function() {document.getElementById("body-output").innerHTML = ""; addAll() }
document.getElementById("collegesbutton").onclick = function() { addColleges() };
document.getElementById("companiesbutton").onclick = function() { addCompanies() };
document.getElementById("militarybutton").onclick = function() { addMilitary() };
document.getElementById("Unionsbutton").onclick = function() { addUnions() };
document.getElementById("Manufacturing").onclick = function() { addinterest("manufacturing") };
document.getElementById("Transportation").onclick = function() { addinterest("transportation") };
document.getElementById("Engineering").onclick = function() { addinterest("engineering") };
document.getElementById("HealthSciences").onclick = function() { addinterest("health sciences") };
document.getElementById("Communication").onclick = function() { addinterest("communications") };
document.getElementById("PublicSafety").onclick = function() { addinterest("public safety") };
document.getElementById("CulinaryArts").onclick = function() { addinterest("culinary arts") };
document.getElementById("Construction").onclick = function() { addinterest("construction") };
document.getElementById("ComputerTechnology").onclick = function() { addinterest("computer technology") };
document.getElementById("AnimalScience/Agriculture").onclick = function() { addinterest("animal science/agriculture") };
document.getElementById("search").onclick = function() { addinterest((document.getElementById("ui").value).toLowerCase()) };
document.getElementById("favorite-view").onclick = function() { addFavoriteCards() };
// document.getElementById("foyerBTN").onclick = function() { addFoyer() };
// document.getElementById("assemblyBTN").onclick = function() { addAssembly() };
// document.getElementById("autoServiceBTN").onclick = function() { addAuto() };
// document.getElementById("constructionBTN").onclick = function() { addConstruction() };

// document.getElementById("assemblyBTN").onclick = function() { window.open("index.html?area=1", "_self") };
// document.getElementById("autoServiceBTN").onclick = function() { window.open("index.html?area=3", "_self") };
// document.getElementById("constructionBTN").onclick = function() { window.open("index.html?area=4", "_self") };


// adds a event to lisen if enter is clicked when it is it will search the page becuase its annoying to have to type then click search button
document.onkeydown = function(e) {
        e = e || window.event;
        switch (e.which || e.keyCode) {
            case 13:
                { window.open("index.html?search=" + document.getElementById("ui").value, "_self"); }
                break;
        }
    }
    //the addCard function takes in "l" which would be a list and uses it to build out each card
async function addCard(l) {

    //getting the body's previous information
    var prevDiv = document.getElementById("body-output").innerHTML;
    // sets image to duck if img is broken 
    if (l["logo"] === " ") { l["logo"] = "./images/duck.png" }
    // creates basic div layout of the div that we append to the main div

    //container

    var div = `
    <div class="card mb-3" id="{1}-card" style="max-width: 95%;" align="left">
    <div class="row g-0">
    <div class="col-md-2">
    <img src="{0}" class="img-fluid rounded-start" style="padding:10px; object-fit:contain;" alt="{1} logo" >
    </div>
    <div class="col-md-7">
    <div class="card-body">
    
    <h5 class="card-title" style="font-size: 27px;">{1}</h5>
    <div class="card-body">`.format(l["logo"], l["name"]);

    // check the type and make the color change depending of wha type it is 
    let cardColor
    if (l["type"] === "College") {
        cardColor = "danger"
    } else if (l["type"] === "Company") {
        cardColor = "primary"
    } else if (l["type"] === "Union") {
        cardColor = "union"
    } else {
        cardColor = "success"
    }

    //Card start here
    // let setStar = "images/starUnchecked.png"
    // console.log(favorites)
    // if (favorites.includes(l) == true){
    //     console.log("ME IM HERE "+l["name"])
    //     setStar = "images/star.png"
    // }
    //div = div + `   </div>
    //<p class="card-text">{0}</p>
    //            </div>
    //            </div>
    //            <div class="col-md-3" align="center" style="padding-right:15px;padding-left:15px;">
    //        <button style="height:50px;" id="{1}-star" class="star-button"><img src="starUnchecked.png" style="height:100%;"  id="{1}star-img" ></button>
    //        <div class="card-body">
    //        

    //        <p class="card-text">Interest Areas:</p>
    //        </div> 
    //        
    //            <ul class="list-group list-group-flush">`.format(l["desc"],l["name"],setStar);


    if (cardLayout == "casual"){
        var div = `
        <div class="card mb-3" style="max-width: 95%;" align="left">
        <div class="row g-0">
        <div class="col-md-2">
        <button style="height:50px;" id="{1}-star" class="star-button"><img src="images/starUnchecked.png" style="height:100%;"  id="{1}star-img" ></button>
        <img src="{0}" class="img-fluid rounded-start" style="padding:10px; object-fit:contain;" alt="{1} logo" >
        </div>
        <div class="col-md-7">
        <div class="card-body">
        
        <h5 class="card-title" style="font-size: 27px;">{1}</h5>
        <div class="card-body">`.format(l["logo"], l["name"]);
    }
    else{
        var div = `
        <div class="card mb-3 card-{3}" style="max-width: 95%;" align="left">
        <div class="row g-0">
        <div class="col-md-2" style="width:25%">
        <img src="{0}" class="img-fluid rounded-start" style="padding:10px; justify-content: center;" alt="{1} logo" >
        </div>
        <div class="col-md-7" style="width:75%;display:table;">
        <div class="card-body" style="display: table-cell;vertical-align: middle;">
        <div class="card-body-compact">`.format(l["logo"], l["name"],l["web"],cardColor);
    }


    // check the type and make the color change depending of wha type it is 
    //  with it being in this if statement the buttons won't appear within compact mode
    if(cardLayout == "casual"){
        if (l["type"] === "College") {
            div = div + `<a href="{0}" target="_blank" class="btn btn-danger">{1} Website</a>`.format(l["web"], l["name"]);
        } else if (l["type"] === "Company") {
            div = div + `<a href="{0}" target="_blank" class="btn btn-primary">{1} Website</a>`.format(l["web"], l["name"]);
        } else if (l["type"] === "Union") {
            div = div + `<a href="{0}" target="_blank" class="btn btn-union">{1} Website</a>`.format(l["web"], l["name"]);
        } else {
            div = div + `<a href="{0}" target="_blank" class="btn btn-success">{1} Website</a>`.format(l["web"], l["name"]);
        }
    }
    else{
        div = div + `<a href="{0}" target="_blank" class="card-link-text" style="font-size: 20px;">{1} Website</a>`.format(l["web"], l["name"]);
    }
    //card end here hi lol



    
    if(cardLayout == "casual"){
        div = div + `   </div>
        <p class="card-text">{0}</p>
                    </div>
                    </div>
                    <div class="col-md-3" align="center" style="padding-right:15px;padding-left:15px;">
                <div class="card-body">
            
            
                <p class="card-text">Interest Areas:</p>
                </div> 
                    
                    <ul class="list-group list-group-flush">`.format(l["desc"]); //{0} = description, saving this for compact mode hi lol



    //adding to div depending on how many interest areas are blank
    //will make this smaller is a final version
    if (l["ia2"] === "" && l["ia3"] === "" && l["ia4"] === "" && l["ia5"] === "") {
        div = div + `<li class="list-group-item">{0}</li>`.format(l["ia1"]);
    } else if (l["ia3"] === "" && l["ia4"] === "" && l["ia5"] === "") {
        div = div + `<li class="list-group-item">{0}</li> 
                    <li class="list-group-item">{1}</li>`.format(l["ia1"], l["ia2"]);
    } else if (l["ia4"] === "" && l["ia5"] === "") {
        div = div + `<li class="list-group-item">{0}</li> 
                    <li class="list-group-item">{1}</li> 
                    <li class="list-group-item">{2}</li>`.format(l["ia1"], l["ia2"], l["ia3"]);
    } else if (l["ia5"] === "") {
        div = div + `<li class="list-group-item">{0}</li> 
                    <li class="list-group-item">{1}</li> 
                    <li class="list-group-item">{2}</li> 
                    <li class="list-group-item">{3}</li>`.format(l["ia1"], l["ia2"], l["ia3"], l["ia4"]);
    } else {
        div = div + `<li class="list-group-item">{0}</li> 
        <li class="list-group-item">{1}</li> 
                    <li class="list-group-item">{2}</li> 
                    <li class="list-group-item">{3}</li> 
                    <li class="list-group-item">{4}</li>`.format(l["ia1"], l["ia2"], l["ia3"], l["ia4"], l["ia5"]);
    }

    }
    
    
    div = div + `</ul></div></div></div>`;
    //adding the new information to the previous information and putting it into the body
    // const container = document.getElementById("body-output");
    // const cardHTML = prevDiv + div
    //document.getElementById("body-output").insertAdjacentHTML("beforeend",prevDiv + div)
    document.getElementById("body-output").innerHTML = prevDiv + div

    //Thanks fingle AI Olivia For fixinging I want to perish!
    
    // const currentCard = document.getElementById("body-output").lastElementChild
    // const star =  document.getElementById(l["name"]+"-star")
    // return star
    // star.addEventListener("click", () => {
    //     addFavorite(l["name"]);
    // });

        // document.onclick=sortInterest(1)
}

function addFavorite(name){
    let starImg = document.getElementById(name["name"]+"star-img")
    console.log(name);
    if (favorites.includes(name) == false){
        favorites.push(name);
        console.log(name+" added");
        
        starImg.src = "images/star.png"
    }
    else{
        let nameIndex = favorites.indexOf(name)
        delete favorites[nameIndex]
        console.log(name+" removed");
        console.log(favorites)

        starImg.src = "images/starUnchecked.png"
    }
}

// jquerry to add function to a button that shows up when you scroll down a bit that wil take you back to the top of the screen
$(window).scroll(function() {
    if ($(this).scrollTop() >= 50) {
        $('.return-to-top').fadeIn(250);
    } else {
        $('.return-to-top').fadeOut(250);
    }
});
$('.return-to-top').click(function() { //add an animation to return back to the top of the screen
    $('body,html').animate({
        scrollTop: 0
    }, 100);
});

// when ?search= is entered after the url it is loaded into the search bar and automatically searched.
// this is used by the map
search(document.URL.split("?search=")[1])

function search(search) {
    var search = search
    if (search != undefined) {
        search = decodeURI(search)
        document.getElementById("ui").value = search
        addinterest((document.getElementById("ui").value).toLowerCase())

    }
}
// check if you previously* searched something and keep it on the searchbar so if you refressh then it wont un search

var interest = document.URL.split("?interest=")[1]
if (interest != undefined) {
    interest = decodeURI(interest)
    if (interest == "college") {
        addColleges()
    } else if (interest == "military") {
        addMilitary()
    } else if (interest == "companies") {
        addCompanies()
    } else if (interest == "Union") {
        addUnions()
    } else if (interest == "favorites") {

    } else {
        addinterest((interest))
    }

}
// add the code to invert the colors of the screen 
var inverted = false;
const css = `
img,.btn, .dropdown-content,#search{
    -webkit-filter: invert(100%);
    -moz-filter: invert(100%);
    -o-filter: invert(100%);
    -ms-filter: invert(100%);
    z-index: 999;
}


html {
    -webkit-filter: invert(85%);
    -moz-filter: invert(85%);
    -o-filter: invert(85%);
    -ms-filter: invert(85%);
}
    
.nav-item{
    -webkit-filter: invert(100%);
    -moz-filter: invert(100%);
    -o-filter: invert(100%);
    -ms-filter: invert(100%);
    z-index: 999;
}`


const head = document.head
const style = document.createElement('style')
    // function to invert the colors of the screen 

function invertColor() {

    document.getElementById("inverted").classList.add("fa-sun-o")
    document.getElementById("inverted").classList.remove("fa-moon-o")
    if (style.styleSheet) {
        style.styleSheet.cssText = css;
    } else {
        style.appendChild(document.createTextNode(css));
    }
    if (inverted) {
        head.removeChild(style);
        inverted = false;
        document.getElementById("inverted").classList.add("fa-moon-o");
        document.getElementById("inverted").classList.remove("fa-sun-o");
        return
    }
    inverted = true;
    head.appendChild(style);

    // document.getElementById("invert").
}
document.getElementById("invert").onclick = function() { invertColor() };

//view switching (2-Column and Compact)
function toggleView(cardType){

    document.getElementById("body-output").innerHTML = "";
    cardLayout = cardType;

    if (cardType == "casual") {
        document.getElementById("body-output").className = "body-2-column"
    }
    else{
        document.getElementById("body-output").className = "body-compact"
    }

    addAll()
}
document.getElementById("casualLayout").onclick = function() { toggleView("casual") };
document.getElementById("compactLayout").onclick = function() { toggleView("compact") };