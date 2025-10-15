var mynode = document.querySelector("#changingcolors");

function turnColor (color){

    if(color == 1){
        mynode.children[0].style.color = "red";
    }else if(color == 2){
         mynode.children[0].style.color = "blue";
    }else if(color == 3){
         mynode.children[0].style.color = "green";
    }else{
         mynode.children[0].style.color = "black";
    }

}
