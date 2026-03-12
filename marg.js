
//-----
var hasID = prompt("Are you wearing school ID?(yes/no)");

    if (hasID.toLowerCase() == "yes") {
        alert("Welcome to the event!");
    } else if (hasID.toLowerCase == "no") {
       alert("Please show your ID");
    } else {
        alert("Invalid answer");
    }

//----
var fare1 = prompt("Are you a student?(yes/no)");
var fare2 = prompt("Are you a senior?(yes/no)");

     if (fare1.toLowerCase() == "yes" || fare2.toLowerCase() == "yes") {
        alert("You get a discounted fare.");
     } else if (fare1.toLowerCase() == "no" || fare2.toLowerCase() == "no") {
        alert("You will pay regular fare.");
     } else {
        alert("Invalid answer");
     }
//---

var grade = Number(prompt("What is your quiz score?"));

    if (grade >= 90 && grade <= 100) {
        alert("Excellent"); 
    } else if (grade >=75 && grade <= 89) {
        alert("GoodJob!")
    } else if (grade >=60 && grade <= 74) {
        alert("You passed!")
    } else if (grade <= 60) {
        alert("You need to review");
    } else {
        alert("invalid answer"); 
    }

//----

var Data = prompt("Choose your data promos(A/B/C)").toUpperCase();

    switch(Data) {
    case "A":
        alert("1GB for a day");
        break;
    case "B":
        alert("5GB for 7 days");
        break;
    case "C":
        alert("10GB for 10 days");
    default: 
        alert("Invalid answer");
}

//---
let vowel = prompt("Enter your full name.").toLowerCase();
let count = 0;

for (let i = 0; i < vowel.length; i++) { 
     if (vowel[i] == "a" || vowel[i] == "e" || vowel[i] == "i" || vowel[i] == "o" || vowel[i] == "u") {
        count++; 

   } 
}   

alert("You have " + count + " vowels! ");

//------









