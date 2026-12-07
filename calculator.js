const answer = document.getElementById("Answer");
let answerStatus = 1;

window.onload = function (){
answer.style.display = "none";
}

function checkStatus(){
//Float will work for no integers
let mass = parseFloat(document.getElementById("mass").value);
let theta = parseFloat(document.getElementById("theta").value);
let gravity = parseFloat(document.getElementById("gravity").value);
let friction = parseFloat(document.getElementById("friction").value);
const answer = document.getElementById("Answer");

theta = theta * (Math.PI / 180);
let firstCompare = Math.tan(theta);
console.log(theta);
console.log(firstCompare);
if (firstCompare > friction)
{
    document.getElementById("Answer").textContent = "It will fall";
    answer.style.display = "";
    answer.style.backgroundColor = 'rgb(172,225,175)';
    answer.style.height = '30px';
    answer.style.width = '300px';
    answer.style.border = '2px solid black';
    answer.style.marginLeft = 'auto';
    answer.style.marginRight = 'auto';
    answer.style.textAlign = 'center';
    answer.style.fontSize = '20px';
}
else
{
    document.getElementById("Answer").textContent = "It will stay put";
    answer.style.display = "";
    answer.style.backgroundColor = 'rgb(244,113,116)';
    answer.style.height = '30px';
    answer.style.width = '300px';
    answer.style.border = '2px solid black';
    answer.style.marginLeft = 'auto';
    answer.style.marginRight = 'auto';
    answer.style.textAlign = 'center';
    answer.style.fontSize = '20px';
}


}

function answerReveal(){
if (answerStatus === 1){
answer.style.display = ""; 
answerStatus = 0;     
}

else{
answer.style.display = "none";   
answerStatus = 1;
}
}



