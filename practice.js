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


function answer4(){
    let attempt4 = parseFloat(document.getElementById("question4").value);
    console.log(attempt4);
    if (attempt4 === 4.90){
    revealAnswer4.style.display = "";
    revealAnswer4.style.backgroundColor = 'rgb(172,225,175)';
    document.getElementById("revealAnswer4").textContent="Excellent!"
    button4.style.display = "none";
    }
    else{
    revealAnswer4.style.display = "";
    revealAnswer4.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer4").textContent="Incorrect"   
    button4.style.display = "none";
    }
}

function answer5(){
    let attempt5 = parseFloat(document.getElementById("question5").value);
    if (attempt5 === 4.43){
    revealAnswer5.style.display = "";
    revealAnswer5.style.backgroundColor = 'rgb(172,225,175)';
    document.getElementById("revealAnswer5").textContent="Excellent!"
    button5.style.display = "none";
    }
    else{
    revealAnswer5.style.display = "";
    revealAnswer5.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer5").textContent="Incorrect"   
    button5.style.display = "none";
    }
}

function answer6(){
    let attempt6 = parseFloat(document.getElementById("question6").value);
    if (attempt6 === 4.90){
    revealAnswer6.style.display = "";
    revealAnswer6.style.backgroundColor = 'rgb(172,225,175)';
    document.getElementById("revealAnswer6").textContent="Excellent!"
    button6.style.display = "none";
    }
    else{
    revealAnswer6.style.display = "";
    revealAnswer6.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer6").textContent="Incorrect"   
    button6.style.display = "none";
    }
}

function answer7(){
 if(document.getElementById("answer7A").checked){
    revealAnswer7.style.display = "";
    revealAnswer7.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer7").textContent="Incorrect" 
    button7.style.display = "none";
    }
    else if(document.getElementById("answer7B").checked){
    revealAnswer7.style.display = "";
    revealAnswer7.style.backgroundColor = 'rgb(172,225,175)';
    document.getElementById("revealAnswer7").textContent="Correct!"
    button7.style.display = "none";
    }
    else if(document.getElementById("answer7C").checked){
    revealAnswer7.style.display = "";
    revealAnswer7.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer7").textContent="Incorrect"   
    button7.style.display = "none";
    }
    else if(document.getElementById("answer7D").checked){
    revealAnswer7.style.display = "";
    revealAnswer7.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer7").textContent="Incorrect"   
    button7.style.display = "none";
    }
}

function answer8(){
    let attempt8 = parseFloat(document.getElementById("question8").value);
    if (attempt8 === 0.00564){
    revealAnswer8.style.display = "";
    revealAnswer8.style.backgroundColor = 'rgb(172,225,175)';
    document.getElementById("revealAnswer8").textContent="Incredible!"
    button8.style.display = "none";
    }
    else{
    revealAnswer8.style.display = "";
    revealAnswer8.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer8").textContent="Incorrect"   
    button8.style.display = "none";
    }
}

function answer9(){
    let attempt9 = parseFloat(document.getElementById("question9").value);
    if (attempt9 === 0.151){
    revealAnswer9.style.display = "";
    revealAnswer9.style.backgroundColor = 'rgb(172,225,175)';
    document.getElementById("revealAnswer9").textContent="Incredible!"
    button9.style.display = "none";
    }
    else{
    revealAnswer9.style.display = "";
    revealAnswer9.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer9").textContent="Incorrect"   
    button9.style.display = "none";
    }


}

function answer10(){
    let attempt10 = parseFloat(document.getElementById("question10").value);
    if (attempt10 === 831){
    revealAnswer10.style.display = "";
    revealAnswer10.style.backgroundColor = 'rgb(172,225,175)';
    document.getElementById("revealAnswer10").textContent="Incredible!"
    button10.style.display = "none";
    }
    else{
    revealAnswer10.style.display = "";
    revealAnswer10.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer10").textContent="Incorrect"   
    button10.style.display = "none";
    }


}

function answer11(){
    let attempt11 = parseFloat(document.getElementById("question11").value);
    if (attempt11 === 0.05){
    revealAnswer11.style.display = "";
    revealAnswer11.style.backgroundColor = 'rgb(172,225,175)';
    document.getElementById("revealAnswer11").textContent="Incredible!"
    button11.style.display = "none";
    }
    else{
    revealAnswer11.style.display = "";
    revealAnswer11.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer11").textContent="Incorrect" 
    button11.style.display = "none";
    }


}
