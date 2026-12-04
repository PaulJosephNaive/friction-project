//Function to check what's clicked when button with answer1 is clicked.
function answer1(){
    const revealAnswer1 = document.getElementById("revealAnswer1")
    if(document.getElementById("answer1A").checked){
    revealAnswer1.style.display = "";
    document.getElementById("revealAnswer1").textContent="That's correct! Great Job"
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

function answer2(){
    const revealAnswer2 = document.getElementById("revealAnswer2")
    if(document.getElementById("answer2A").checked){
    revealAnswer2.style.display = "";
    document.getElementById("revealAnswer2").textContent="Wrong"
    }
    else if(document.getElementById("answer2B").checked){
    revealAnswer2.style.display = "";
    document.getElementById("revealAnswer2").textContent="Wrong"
    }
    else if(document.getElementById("answer2C").checked){
    revealAnswer2.style.display = "";
    document.getElementById("revealAnswer2").textContent="Correct"   
    }
    else if(document.getElementById("answer2D").checked){
    revealAnswer2.style.display = "";
    document.getElementById("revealAnswer2").textContent="Wrong"   
    }
}

/* This is something I learnt online where, because some lines in my css override
the .hidden function, revealAnswer1.style.display = "none" hides the element.
*/
window.onload = function (){
const revealAnswer1 = document.getElementById("revealAnswer1")
const revealAnswer2 = document.getElementById("revealAnswer2")
revealAnswer1.style.display = "none";
revealAnswer2.style.display = "none";
}