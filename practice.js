const revealAnswer1 = document.getElementById("revealAnswer1");
const revealAnswer2 = document.getElementById("revealAnswer2");
const revealAnswer3 = document.getElementById("revealAnswer3");
const revealAnswer4 = document.getElementById("revealAnswer4");
const revealAnswer5 = document.getElementById("revealAnswer5");
const revealAnswer6 = document.getElementById("revealAnswer6");
const revealAnswer7 = document.getElementById("revealAnswer7");
const revealAnswer8 = document.getElementById("revealAnswer8");
const revealAnswer9 = document.getElementById("revealAnswer9");
const revealAnswer10 = document.getElementById("revealAnswer10");
const revealAnswer11 = document.getElementById("revealAnswer11");

const button1 = document.getElementById("button1");
const button2 = document.getElementById("button2");
const button3 = document.getElementById("button3");
const button4 = document.getElementById("button4");
const button5 = document.getElementById("button5");
const button6 = document.getElementById("button6");
const button7 = document.getElementById("button7");
const button8 = document.getElementById("button8");
const button9 = document.getElementById("button9");
const button10 = document.getElementById("button10");
const button11 = document.getElementById("button11");


window.onload = function (){
revealAnswer1.style.display = "none";
revealAnswer2.style.display = "none";
revealAnswer3.style.display = "none";
revealAnswer4.style.display = "none";
revealAnswer5.style.display = "none";
revealAnswer6.style.display = "none";
revealAnswer7.style.display = "none";
revealAnswer8.style.display = "none";
revealAnswer9.style.display = "none";
revealAnswer10.style.display = "none";
revealAnswer11.style.display = "none";
}

function answer1(){
    if(document.getElementById("answer1A").checked){
    revealAnswer1.style.display = "";
    revealAnswer1.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer1").textContent="Incorrect"
    button1.style.display = "none";
    }
    else if(document.getElementById("answer1B").checked){
    revealAnswer1.style.display = "";
     revealAnswer1.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer1").textContent="Incorrect"
    button1.style.display = "none";
    }
    else if(document.getElementById("answer1C").checked){
    revealAnswer1.style.display = "";
     revealAnswer1.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer1").textContent="Incorrect"   
    button1.style.display = "none";
    }
    else if(document.getElementById("answer1D").checked){
    revealAnswer1.style.display = "";
    revealAnswer1.style.backgroundColor = 'rgb(172,225,175)';
    document.getElementById("revealAnswer1").textContent="Correct!"
    button1.style.display = "none";
    }
}

function answer2(){
    if(document.getElementById("answer2A").checked){
    revealAnswer2.style.display = "";
    revealAnswer2.style.backgroundColor = 'rgb(172,225,175)';
    document.getElementById("revealAnswer2").textContent="Correct!"
    button2.style.display = "none";
    }
    else if(document.getElementById("answer2B").checked){
    revealAnswer2.style.display = "";
    revealAnswer2.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer2").textContent="Incorrect"
    button2.style.display = "none";
    }
    else if(document.getElementById("answer2C").checked){
    revealAnswer2.style.display = "";
    revealAnswer2.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer2").textContent="Incorrect"   
    button2.style.display = "none";
    }
    else if(document.getElementById("answer2D").checked){
    revealAnswer2.style.display = "";
    revealAnswer2.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer2").textContent="Incorrect"   
    button2.style.display = "none";
    }
}

function answer3(){
    if(document.getElementById("answer3A").checked){
    revealAnswer3.style.display = "";
    revealAnswer3.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer3").textContent="Incorrect" 
    button3.style.display = "none";
    }
    else if(document.getElementById("answer3B").checked){
    revealAnswer3.style.display = "";
    revealAnswer3.style.backgroundColor = 'rgb(172,225,175)';
    document.getElementById("revealAnswer3").textContent="Correct!"
    button3.style.display = "none";
    }
    else if(document.getElementById("answer3C").checked){
    revealAnswer3.style.display = "";
    revealAnswer3.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer3").textContent="Incorrect"   
    button3.style.display = "none";
    }
    else if(document.getElementById("answer3D").checked){
    revealAnswer3.style.display = "";
    revealAnswer3.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer3").textContent="Incorrect"   
    button3.style.display = "none";
    }
}


