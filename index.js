/* When one checks their answer regarding the first question, the function will check which radio button was clicked.
Depending on the answer, the div element with the ID of revealAnswer1 will have the text content of why you got the question wrong
or a congratulation message of getting it right.
*/
function answer1(){
    const revealAnswer1 = document.getElementById("revealAnswer1")
    if(document.getElementById("answer1A").checked){
    revealAnswer1.style.display = "";
    document.getElementById("revealAnswer1").textContent="That's correct! Great Job";
    }
    else if(document.getElementById("answer1B").checked){
    revealAnswer1.style.display = "";
    document.getElementById("revealAnswer1").textContent="Incorrect: Remember that static friction is an inequality while kinetic friction is a set in stone value."
    }
    else if(document.getElementById("answer1C").checked){
    revealAnswer1.style.display = "";
    document.getElementById("revealAnswer1").textContent="Incorrect: Read through the Kinetic Friction page once more"   
    }
    else if(document.getElementById("answer1D").checked){
    revealAnswer1.style.display = "";
    document.getElementById("revealAnswer1").textContent="Incorrect: Read through the Kinetic Friction page once more "   
    }
}

//Similar to answer1() function
function answer2(){
    const revealAnswer2 = document.getElementById("revealAnswer2")
    if(document.getElementById("answer2A").checked){
    revealAnswer2.style.display = "";
    document.getElementById("revealAnswer2").textContent="Incorrect, double check your definitions";
    }
    else if(document.getElementById("answer2B").checked){
    revealAnswer2.style.display = "";
    document.getElementById("revealAnswer2").textContent="Incorrect, velocity won't be always constant";
    }
    else if(document.getElementById("answer2C").checked){
    revealAnswer2.style.display = "";
    document.getElementById("revealAnswer2").textContent="That's correct! Impressive1"   
    }
    else if(document.getElementById("answer2D").checked){
    revealAnswer2.style.display = "";
    document.getElementById("revealAnswer2").textContent="Incorrect, double check your definitions"   
    }
}

/* This is something I learnt online where since some lines in my css override
the .hidden function, revealAnswer1.style.display = "none" hides the element. window.onload
runs this function right as the page is loaded.
*/
window.onload = function (){
const revealAnswer1 = document.getElementById("revealAnswer1")
const revealAnswer2 = document.getElementById("revealAnswer2")
revealAnswer1.style.display = "none";
revealAnswer2.style.display = "none";
}