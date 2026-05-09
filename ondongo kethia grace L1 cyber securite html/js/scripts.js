// Animation simple au scroll

window.addEventListener("scroll", function(){

    const navbar = document.querySelector(".custom-nav");

    if(window.scrollY > 50){

        navbar.style.background = "#000";

    }else{

        navbar.style.background = "#020617";
    }

});