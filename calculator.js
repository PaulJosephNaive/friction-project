function checkStatus(){
//Float will work for no integers
let mass = parseFloat(document.getElementById("mass"));
let theta = parseFloat(document.getElementById("theta"));
let gravity = parseFloat(document.getElementById("gravity"));
let friction = parseFloat(document.getElementById("friction"));
const answer = document.getElementById("Answer");

let firstCompare = Math.tan("theta").value;
if (firstCompare > friction)
{
    document.getElementById("Answer").textContent = "It will fall";
    answer.style.display = "";
    answer.style.backgroundColor = 'rgb(172,225,175)';
}
else
{
    document.getElementById("Answer").textContent = "It will stay put";
    answer.style.display = "";
    answer.style.backgroundColor = 'rgb(244,113,116)';
}


}

window.onload = function (){
const answer = document.getElementById("Answer");
answer.style.display = "none";
}

