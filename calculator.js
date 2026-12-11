//answer is the answer box which will state if something will fall or stay put.
const reveal = document.getElementById("answers2");

const answer = document.getElementById("Answer")
let answerStatus = 1;

//When the page loads, the div elements with ID of Answer and answers2 will be hidden.
window.onload = function (){
answer.style.display = "none";
reveal.style.display="none"
}

/* When the button with the ID of answers2 is clicked, the program will assign whatever is in the input textboxes
of "mass", "theta", "gravity", and "friction" to certain variables.
*/
function checkStatus(){
//parseFloat will convert the text entered to a float (decimal containing number).
let mass = parseFloat(document.getElementById("mass").value);
let theta = parseFloat(document.getElementById("theta").value);
let gravity = parseFloat(document.getElementById("gravity").value);
let friction = parseFloat(document.getElementById("friction").value);
const answer = document.getElementById("Answer");

//This turns the theta into radians
theta = theta * (Math.PI / 180);

//firstCompare is found by applying the Math.tan value on theta which calculates its tangent.
let firstCompare = Math.tan(theta);
console.log(theta);
console.log(firstCompare);

/*
If firstCompare is bigger than friction, all the style is applied to the div element with the id of Answer. 
The main characteristics though is the background color will be green, and the textContent will be It will fall
*/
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

/*
If firstCompare is bigger than friction, all the style is applied to the div element with the id of Answer. 
The main characteristics though would be that background color will be red, and the textContent will be It will stay put.
*/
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

//This helps hide/reveal the answer everytime it's clicked
function answerReveal(){
if (answerStatus === 1){
reveal.style.display = ""; 
answerStatus = 0;     
}

else{
reveal.style.display = "none";   
answerStatus = 1;
}
}



