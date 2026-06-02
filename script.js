const roles = [
"Full Stack Developer",
"Web Developer",
"JavaScript Learner",
"Problem Solver"
];

let index = 0;

function changeRole(){

document.getElementById("typing").innerText =
roles[index];

index++;

if(index >= roles.length){
index = 0;
}

}

setInterval(changeRole,2000);

changeRole();

document.querySelector("form")
.addEventListener("submit",function(e){

e.preventDefault();

alert(
"Thank you for contacting me i am always available on whatsapp,email,linkedin and github !"
);

});