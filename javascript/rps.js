var selectInput = document.getElementById("selector");
var imageHolder = document.getElementById("imgHolder");

function changepicMeth(value){

    console.log(value);
    if(value == "1"){
        imageHolder.src = "chafff.png"
    }else if(value == "2"){
        imageHolder.src = "https://www.ubuy.com.ph/productimg/?image=aHR0cHM6Ly9pNS53YWxtYXJ0aW1hZ2VzLmNvbS9zZW8vR29kemlsbGEtS2luZy1vZi1Nb25zdGVycy0xMi1Hb2R6aWxsYS1BY3Rpb24tRmlndXJlXzQzZTcxZDAzLWIzMTAtNDdlMi1hYjc5LTMyY2I2MmQ2N2UyMi5iZjUwOTAwYzBhMWVhNjRiYjlkMmQzZGYxMTY3OGUxMC5qcGVn.jpg"
    }
}