var name = "";
//Number, String, Boolean, Null, Undefined, Symbol

const lastname = "";

function switchscreen() {
    document.getElementById("page-1").style.display = "none";
    document.getElementById("page-2").style.display = "block";
}

function showFeedbackForm() {
    document.getElementById("Feedback-Form").style.display = "block";
    document.getElementById("Feedback-Form").style.display = "none";
}

function closeFeedbackForm() {
    document.getElementById("Feedback-Form").style.display = "none";
    document.getElementById("Feedback-Form").style.display = "inherit";
}

document.addEventListener("keydown",(e)=>{
    console.log(e.key,e.code);

    if(e.key === "Enter"){
        var response = prompt("Enter your name: ");
        console.log(response);

    }
    else{
        alert("Please press the Enter key to enter your name.");
    }
});

// Loops
// for(start ; condition ; ending)
for(let i=0;i<=5;i++){
    console.log(i);
}