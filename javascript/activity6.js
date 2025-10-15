var mydode = document.getElementById("div1");
var mynode2 = document.getElementById("div2");
var buttonClick = document.getElementById("clicker");

function getinfo() {
    var name = mydode.children[2].value;
    var age = mydode.children[4].value;
    var bday = mydode.children[6].value;

    var newElement = document.createElement("p");
    newElement.innerText = "My name is " + name + " and I am " + age + " years old and I was born on " + bday + ". Thank you";
    mydode.appendChild(newElement);

}

function hider() {
    var nodestyle = mynode2.style.display;
    var status = (nodestyle == "block") ? "none" : "block";
    mynode2.style.display = status;

    status == "block" ? alert("Section Shown") : alert("Section Shown");

}