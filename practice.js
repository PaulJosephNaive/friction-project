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

const insights = document.getElementById("insights");

let status1 = 0;
let status2 = 0;
let status3 = 0;
let status4 = 0;
let status5 = 0;
let status6 = 0;
let status7 = 0;
let status8 = 0;
let status9 = 0;
let status10 = 0;
let status11 = 0;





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
insights.style.display = "none";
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
    status1 = 1;
    }
}

function answer2(){
    if(document.getElementById("answer2A").checked){
    revealAnswer2.style.display = "";
    revealAnswer2.style.backgroundColor = 'rgb(172,225,175)';
    document.getElementById("revealAnswer2").textContent="Correct!"
    button2.style.display = "none";
    status2 = 1;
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
    status3 = 1;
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
    status4 = 1;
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
    status5 = 1;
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
    status6 = 1;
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
    status7 = 1;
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
    status8 = 1;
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
    status9 = 1;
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
    status10 = 1;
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
    status11 = 1;
    }
    else{
    revealAnswer11.style.display = "";
    revealAnswer11.style.backgroundColor = 'rgb(244,113,116)';
    document.getElementById("revealAnswer11").textContent="Incorrect" 
    button11.style.display = "none";
    }


}

function report(){
let time1 = parseFloat(document.getElementById("answer1Speed").value);
let time2 = parseFloat(document.getElementById("answer2Speed").value);
let time3 = parseFloat(document.getElementById("answer3Speed").value);
let time4 = parseFloat(document.getElementById("answer4Speed").value);
let time5 = parseFloat(document.getElementById("answer5Speed").value);
let time6 = parseFloat(document.getElementById("answer6Speed").value);
let time7 = parseFloat(document.getElementById("answer7Speed").value);
let time8 = parseFloat(document.getElementById("answer8Speed").value);
let time9 = parseFloat(document.getElementById("answer9Speed").value);
let time10 = parseFloat(document.getElementById("answer10Speed").value);
let time11 = parseFloat(document.getElementById("answer11Speed").value);

let totalTime = 1700 + time1 + time2 + time3 + time4 + time5 + time6 + time7 + time8 + time9 + time10 + time11;

let score = 9 + status1 + status2 + status3 + status4 + status5 + status6 + status7 + status8 + status9 + status10 + status11;
let percentage = score / 11 * 100

//I learnt that this truncates the percentage into an integer
percentage = Math.trunc(percentage);
let message = "Score out of 11: " + score + "/11";
message += "<br>Raw Percentage: " + percentage + "%"
message += "<br>Comments:<br>"

//Used to decide tone in the second part of comment
let goodPerformance = 0;
//Testing to check if it works
console.log(message);
if (score >= 10)
{
message += "Phenomenal Work! Having achieved a " + score + "/11 means you are well into the 5 range using the AP curve. You have fully mastered friction, and I'm sure you'll do exceptional in real tests regarding this topic!"; 
goodPerformance = 1;
}
else if (score >= 8)
{
message += "Impressive job! Having achieved a " + score + "/11 means you would've scored a 5 using the AP curve. Although there is still a little room for improvement, this is an amazing acheivement. I would recommend reviewing this topic a bit more before you have a real test just to make sure you'll repeat this kind of performance there as well! "; 
goodPerformance = 1;
}
else if (score >= 6)
{
message += "Good job! Although your raw percentage may look quite low, you have actually scored a 4 on the AP curve. This is a wonderful achievement, though, if you're aiming for a 5, it would be a great idea to review this topic some more to fully conceptualize friction. Nevertheless, great work!";
goodPerformance = 1;
}
else if (score >= 5)
{
message += "Although your raw percentage may look low, note that this is a 3 on the AP curve which means this is around passing performance. If you are interested in jumping to the 4 + 5 territories, review your mistakes and look at the Home page to fill any gaps in knowledge. Please note though that this is a college-level class, so your achievement is still highly commendable!"; 
}
else if (score >= 3)
{
message += "This performance would've scored a 2 on the AP curve. A 2 is not considered passing, so it would be a good idea to review your mistakes and check the home page to fully conceptualize the material. Please note that personally, I found friction to be one of the hardest topics in Unit 2, so don't worry if your score is still low. Just continue practicing and consider retaking this quiz. I know with more practice you'll do even better!";   
}
else
{
message += "This performance would've scored a 1 on the AP curve. A 1 is not considered passing, so it would be a good idea to review your mistakes and check the home page to fully conceptualize the material. Please note that personally, I found friction to be one of the hardest topics in Unit 2, so don't worry if your score is still low. Just continue practicing and consider retaking this quiz. I know with more practice you'll do even better!";  
}

if (goodPerformance === 1)
{
    if (totalTime > 1800)
    {
        message += " But, even though you have a fabulous score, when totaling the time it took you to solve everything, you took quite longer than the ideal AP pace. Although mastery of content is an important part, make sure to work on your time-management as well!"
    }
    else if (totalTime > 1500)
    {
        message += " Furthermore, when totaling the time it took you to solve everything, you are around the pace of the ideal AP pace. This means not only do you have a mastery of content, but you also solve things efficiently! "
    }
    else{
        console.log("hi");
        console.log(totalTime);
        message += " What's incredible is that you've also completed this section at a fast pace! Way faster than the ideal AP pace! In real tests though, use the extra time to check your answers as it could help with increasing accuracy."
    }
}
else{
if (totalTime > 1800)
{
    message += " Furthermore, try focusing on improving your pace. When totaling the time it took to solve everything, you took quite longer than the ideal AP pace."
}
else if (totalTime > 1500)
{
    message += " Despite a score that could be improved, you completed the questions in a remarkable pace (around the ideal AP pace). All that's left is improving your mastery of content!"
}
else{
    message += " Despite the score that could be improved, you compelted the section at an incredibly quick pace (faster than the ideal AP pace). If you believe some of your mistakes were careless, it would be good to use the extra time to check your answers as it could help with increasing accuracy."
}
}
//Calculating how long AP style questions would give you, 27 minutes (1620 seconds is the ideal amount of time to complete all these questions.) 

document.getElementById("insights").innerHTML=message;
insights.style.display = "";


}