
const firstdiv = document.getElementById("box1");
firstdiv.addEventListener("click", function() {
    firstdiv.style.backgroundColor = "red";
    firstdiv.style.color = "white";
});



const seconddiv = document.getElementById("box2");
seconddiv.addEventListener("click", function() {
    seconddiv.style.backgroundColor = "blue";
    seconddiv.style.color = "white";
});

const thirddiv = document.getElementById("box3");
thirddiv.addEventListener("click", function() {
    thirddiv.style.backgroundColor = "green";
    thirddiv.style.color = "white";
});


const fourthdiv = document.getElementById("box4");
fourthdiv.addEventListener("click", function() {
    fourthdiv.style.backgroundColor = "yellow";
});

document.getElementById("btn").addEventListener("click", function(){
    let myName = document.querySelector("input").value;

    let header = document.querySelector("header");
    if (myName) {
        header.textContent = "Hello," + myName;
    }else{
         header.textContent = "Hello";

    }

})




