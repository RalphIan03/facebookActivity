var email_inp = document.getElementById("email");
var pass_inp = document.getElementById("password");
var logincard = document.getElementById("loginmain");

var myemail = "sample@gmail.com";
var password = "gwapoko1234";

function loginfunction(){
    var getemail = email_inp.value;
    var getpass = pass_inp.value;

    if(getemail == myemail && getpass == password){
       window.location.href = "cardactivity.html";
    }else{
        alert("Password and Email is Incorrect");

        email_inp.style = "border-color: red; color: red";
        pass_inp.style = "border-color: red; color: red";
    }
}